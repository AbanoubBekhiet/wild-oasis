import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://ckxknigcewwrkucjdbxf.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNreGtuaWdjZXd3cmt1Y2pkYnhmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwNTM3MTIsImV4cCI6MjA3NjYyOTcxMn0.ep1FAlrBvXa4JsTHBRoZwXFdxH2tLF62ImVXkl4-rPo";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
