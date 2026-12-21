"use client";
import {useEffect,useState} from "react";
import {supabase} from "@/lib/supabase";

export default function Admin(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [user,setUser]=useState<any>(null);
  const [msg,setMsg]=useState("");
  const [title,setTitle]=useState("");
  const [slug,setSlug]=useState("");
  const [category,setCategory]=useState("Entertainment");
  const [excerpt,setExcerpt]=useState("");
  const [content,setContent]=useState("");
  const [image,setImage]=useState("");
  const [status,setStatus]=useState("draft");

  useEffect(()=>{
    supabase.auth.getSession().then(({data})=>setUser(data.session?.user??null));
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,session)=>{
      setUser(session?.user??null);
    });
    return ()=>subscription.unsubscribe();
  },[]);

  async function login(e:any){
    e.preventDefault();
    const {data,error}=await supabase.auth.signInWithPassword({email,password});
    setMsg(error?.message||"Signed in.");
    setUser(data.user);
  }

  async function socialLogin(provider:"google"|"facebook"){
    setMsg("");
    const {error}=await supabase.auth.signInWithOAuth({
      provider,
      options:{redirectTo:`${window.location.origin}/admin`}
    });
    if(error)setMsg(error.message);
  }

  async function publish(e:any){
    e.preventDefault();
    if(!user){setMsg("Sign in first.");return}
    const {error}=await supabase.from("articles").insert({title,slug:slug||title.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),category,excerpt,content,cover_image:image||null,status,author:user.email,featured:false});
    setMsg(error?.message||"Story saved.");
    if(!error){setTitle("");setSlug("");setExcerpt("");setContent("");setImage("");}
  }

  return <main className="shell"><div className="admin-wrap"><div className="kicker">BRADO BUZZ NEWSROOM</div><h1 style={{fontFamily:"Space Grotesk"}}>Editorial dashboard</h1>{!user?<><p>Sign in with your editor account to manage BRADO BUZZ stories.</p><div style={{display:"grid",gap:10,marginBottom:18}}><button type="button" className="btn" onClick={()=>socialLogin("google")}>Continue with Google</button><button type="button" className="btn dark" onClick={()=>socialLogin("facebook")}>Continue with Facebook</button></div><div style={{display:"flex",alignItems:"center",gap:12,margin:"18px 0",color:"#777"}}><hr style={{flex:1}}/><span>OR USE EMAIL</span><hr style={{flex:1}}/></div><form onSubmit={login}><div className="field"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></div><div className="field"><label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></div><button className="btn">Sign in</button></form></>:<><p>Signed in as {user.email||user.user_metadata?.full_name||"editor"}</p><button className="btn dark" onClick={async()=>{await supabase.auth.signOut();setUser(null)}}>Sign out</button><hr/><h2>Create a story</h2><form onSubmit={publish}><div className="field"><label>Headline</label><input value={title} onChange={e=>setTitle(e.target.value)} required/></div><div className="field"><label>URL slug (optional)</label><input value={slug} onChange={e=>setSlug(e.target.value)} placeholder="headline-as-url"/></div><div className="field"><label>Category</label><select value={category} onChange={e=>setCategory(e.target.value)}>{["Entertainment","News","Lifestyle","Interviews","Videos","Sports"].map(x=><option key={x}>{x}</option>)}</select></div><div className="field"><label>Short summary</label><textarea value={excerpt} onChange={e=>setExcerpt(e.target.value)} rows={3}/></div><div className="field"><label>Article body</label><textarea value={content} onChange={e=>setContent(e.target.value)} rows={12} required/></div><div className="field"><label>Cover image URL</label><input value={image} onChange={e=>setImage(e.target.value)} placeholder="https://..."/></div><div className="field"><label>Publication status</label><select value={status} onChange={e=>setStatus(e.target.value)}><option value="draft">Save as draft</option><option value="published">Publish now</option></select></div><button className="btn">Save story</button></form></>}{msg&&<p style={{marginTop:18,fontWeight:700}}>{msg}</p>}</div></main>;
}
