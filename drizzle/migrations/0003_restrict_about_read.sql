DROP POLICY IF EXISTS about_read ON public.about_content;
CREATE POLICY about_read ON public.about_content FOR SELECT TO anon, authenticated USING (id = 'main' OR public.is_site_admin());