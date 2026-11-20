import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { privateHead } from '@/lib/search-report';
export const Route = createFileRoute('/reset-password')({head:()=>privateHead('Reset password','Set a new password for your Sambhranta account.'),component:ResetPassword});
function ResetPassword(){const [ready,setReady]=useState(false),[message,setMessage]=useState(''),[busy,setBusy]=useState(false);
 useEffect(()=>{const recovery=new URLSearchParams(window.location.hash.slice(1)).get('type')==='recovery'; if(recovery) void supabase.auth.getUser().then(({data})=>setReady(Boolean(data.user))); const {data}=supabase.auth.onAuthStateChange(event=>{if(event==='PASSWORD_RECOVERY')setReady(true);});return()=>data.subscription.unsubscribe();},[]);
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);const f=new FormData(e.currentTarget);if(f.get('password')!==f.get('confirm')){setMessage('Passwords do not match.');setBusy(false);return;}const {error}=await supabase.auth.updateUser({password:String(f.get('password'))});setMessage(error?.message??'Password updated. You can sign in now.');setBusy(false);}
 return <main className="dashboard-auth wrap"><h1>New password</h1>{ready?<form className="dashboard-auth-form" onSubmit={submit}><label>Password<input name="password" type="password" autoComplete="new-password" minLength={8} required/></label><label>Confirm password<input name="confirm" type="password" autoComplete="new-password" minLength={8} required/></label><Button className="btn btn-primary" disabled={busy}>Save password</Button></form>:<p>Open the password reset link from your email to continue.</p>}<p role="status">{message}</p><Link to="/auth">Back to sign in</Link></main>;
}