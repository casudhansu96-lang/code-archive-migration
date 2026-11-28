DROP POLICY IF EXISTS settings_read ON public.site_settings;
CREATE POLICY settings_read ON public.site_settings FOR SELECT TO anon, authenticated USING (id = 'main' OR public.is_site_admin());