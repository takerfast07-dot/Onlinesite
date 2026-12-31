/* Trust Society public browser configuration. Never put a service-role secret here. */
(() => {
  const projectUrl = 'https://ipgmhvdacbhvvnvcwdhr.supabase.co';
  const publishableKey = 'Sb_publishable_uhJBNaoO27QFUEzLhxaFBw_XzKXETg2'.trim();
  if (!window.supabase?.createClient) { console.error('Trust Society: Supabase SDK did not load.'); return; }
  window.tsSupabase = window.supabase.createClient(projectUrl, publishableKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'trust-society-auth' },
    global: { headers: { 'x-client-info': 'trust-society-web' } }
  });
})();
