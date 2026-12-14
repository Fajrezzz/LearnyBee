// LearnyBee cloud layer — Supabase (auth + sinkronisasi progres).
// Jika window.supabase tidak tersedia (offline / vendor gagal dimuat),
// aplikasi otomatis memakai mode lokal (localStorage) seperti sebelumnya.
const CFG = {
  url: 'https://bfvamdnsstzcdjbvhksq.supabase.co',
  key: 'sb_publishable_Na6reuivrHH70I2MFFQWqQ_6vW__fXt',
};

// Field yang disimpan di app_data (selain name/lang/mode yang punya kolom sendiri).
const isAppData = k => !['name', 'lang', 'mode', 'salt', 'hash', 'cloud', 'email', 'pwPending'].includes(k);

let sb = null, uid = null, email = null, timer = null, pending = null;

export const cloud = {
  get enabled() { return !!sb; },
  get email() { return email; },
  get uid() { return uid; },

  // Buat client + pulihkan sesi tersimpan. Mengembalikan {email,uid} atau null.
  async init() {
    try {
      if (!window.supabase?.createClient) return null;
      sb = window.supabase.createClient(CFG.url, CFG.key, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
      });
      const { data, error } = await sb.auth.getSession();
      if (error) throw error;
      const s = data?.session;
      if (s?.user) {
        uid = s.user.id; email = s.user.email;
        return { email, uid };
      }
      return null;
    } catch (e) {
      console.warn('LearnyBee cloud: mode lokal.', e);
      sb = null;
      return null;
    }
  },

  // Daftar akun baru. {ok, needsConfirm, error}
  async signUp(name, mail, password) {
    try {
      const { data, error } = await sb.auth.signUp({
        email: mail, password,
        options: { data: { name }, emailRedirectTo: location.origin + '/' },
      });
      if (error) return { ok: false, error: friendly(error) };
      const s = data?.session;
      if (s?.user) { uid = s.user.id; email = s.user.email; }
      return { ok: true, needsConfirm: !s, email: data?.user?.email };
    } catch {
      return { ok: false, error: 'Tidak dapat terhubung ke server. Coba lagi.' };
    }
  },

  // Masuk. {ok, error}
  async signIn(mail, password) {
    try {
      const { data, error } = await sb.auth.signInWithPassword({ email: mail, password });
      if (error) return { ok: false, error: friendly(error) };
      uid = data.user.id; email = data.user.email;
      return { ok: true };
    } catch {
      return { ok: false, error: 'Tidak dapat terhubung ke server. Coba lagi.' };
    }
  },

  async signOut() {
    await this.flushNow();
    try { await sb?.auth.signOut(); } catch { /* offline: sesi lokal tetap dibersihkan */ }
    uid = email = null;
  },

  // Ambil profil dari cloud. Mengembalikan objek profil atau null.
  async pull() {
    if (!uid) return null;
    try {
      const { data, error } = await sb.from('lb_profiles').select('display_name,mode,language,app_data').eq('id', uid).maybeSingle();
      if (error) throw error;
      if (!data) return null;
      return {
        name: data.display_name || '', mode: data.mode ?? null, lang: data.language || 'id',
        ...(data.app_data || {}), cloud: true,
      };
    } catch (e) {
      console.warn('LearnyBee cloud: gagal memuat progres.', e);
      return null;
    }
  },

  // Simpan profil ke cloud (debounce 1 detik).
  push(p) {
    if (!uid || !p) return;
    pending = p;
    clearTimeout(timer);
    timer = setTimeout(() => upsertRow(pending), 1000);
  },

  // Paksa simpan segera (untuk logout).
  async flushNow() {
    clearTimeout(timer);
    const p = pending; pending = null;
    if (p) await upsertRow(p);
  },

  // Hapus akun cloud beserta datanya. {ok, error}
  async removeAccount() {
    clearTimeout(timer); pending = null;
    try {
      const { error } = await sb.rpc('lb_delete_my_account');
      if (error) return { ok: false, error: friendly(error) };
      try { await sb.auth.signOut(); } catch { /* akun sudah terhapus */ }
      uid = email = null;
      return { ok: true };
    } catch {
      return { ok: false, error: 'Tidak dapat terhubung ke server. Coba lagi.' };
    }
  },

  // Kirim pesan formulir Kontak. {ok, error}
  async sendContact(name, mail, message) {
    try {
      const { error } = await sb.from('lb_contact_messages').insert({ name, email: mail, message });
      if (error) return { ok: false, error: friendly(error) };
      return { ok: true };
    } catch {
      return { ok: false, error: 'Tidak dapat terhubung ke server. Coba lagi.' };
    }
  },
};

const friendly = e => ({
  'Invalid login credentials': 'Email atau kata sandi tidak cocok.',
  'User already registered': 'Email sudah terdaftar. Silakan masuk.',
  'Email not confirmed': 'Email belum dikonfirmasi. Cek kotak masuk emailmu.',
  'Password should be at least 6 characters': 'Kata sandi minimal 6 karakter.',
  'Signups not allowed': 'Pendaftaran sedang dinonaktifkan.',
  'Failed to fetch': 'Tidak dapat terhubung ke server. Coba lagi.',
}[e?.message] || e?.message || 'Terjadi kesalahan. Coba lagi.');

async function upsertRow(p) {
  if (!p || !uid || !sb) return;
  const appData = {};
  for (const k of Object.keys(p)) if (isAppData(k)) appData[k] = p[k];
  try {
    await sb.from('lb_profiles').upsert({
      id: uid, email, display_name: p.name || '', mode: p.mode ?? null,
      language: p.lang || 'id', app_data: appData, updated_at: new Date().toISOString(),
    }, { onConflict: 'id' });
  } catch (e) {
    console.warn('LearnyBee cloud: gagal menyimpan progres.', e);
  }
}
