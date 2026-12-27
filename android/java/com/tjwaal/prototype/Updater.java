package com.tjwaal.prototype;
import java.io.*;
import java.net.*;
import java.security.MessageDigest;
import java.util.regex.*;
import java.util.zip.*;
/** Keeps downloaded designs on disk. Plain Java so it can be tested off the phone (tests/UpdaterTest.java). */
public class Updater {
  public interface Progress { void at(int percent); }
  static final int NATIVE=1; static final long MAX=40L*1024*1024;
  final File dir; final int bundled; final String[] bases; int at=0; String latest;
  public Updater(File dir,int bundled,String base){ this.dir=dir; this.bundled=bundled; this.bases=base.split(" "); dir.mkdirs(); }

  static String num(String j,String k){ Matcher m=Pattern.compile("\""+k+"\"\\s*:\\s*(\\d+)").matcher(j); return m.find()?m.group(1):"0"; }
  static int build(String j){ return Integer.parseInt(num(j,"build")); }
  static String str(String j,String k){ Matcher m=Pattern.compile("\""+k+"\"\\s*:\\s*\"([^\"]*)\"").matcher(j); return m.find()?m.group(1):""; }
  int read(String n){ try{ BufferedReader r=new BufferedReader(new FileReader(new File(dir,n))); try{ return Integer.parseInt(r.readLine().trim()); } finally{ r.close(); } }catch(Exception e){ return 0; } }
  void write(String n,int v){ try{ File t=new File(dir,n+".tmp"); FileWriter w=new FileWriter(t); w.write(""+v); w.close(); t.renameTo(new File(dir,n)); }catch(IOException e){} }
  File page(int b){ return new File(dir,"design-"+b+"/index.html"); }

  /** Page to open, or null for the one inside the APK. A design that fails to start twice is dropped. */
  public File start(){
    int c=read("current"); if(c<=bundled||!page(c).isFile()) return null;
    int t=read("tries"); if(t>=2){ write("bad",c); write("current",0); write("tries",0); return null; }
    write("tries",t+1); return page(c);
  }
  public void ready(){ write("tries",0); }
  public int installed(){ int c=read("current"); return c>bundled&&page(c).isFile()?c:bundled; }

  /** "latest", "new" or "apk"; the manifest text is kept in latest. */
  public String check() throws IOException {
    String j=null; IOException last=null;
    for(int i=0;i<bases.length&&j==null;i++) try{ ByteArrayOutputStream o=new ByteArrayOutputStream(); get(bases[i]+"version.json?t="+System.currentTimeMillis(),o,64*1024,0,null); String s=o.toString("UTF-8"); if(build(s)==0) throw new IOException("bad manifest"); j=s; at=i; }catch(IOException e){ last=e; }
    if(j==null) throw last; int b=build(j);
    latest=j; if(b<=installed()||b==read("bad")) return "latest";
    return Integer.parseInt(num(j,"app"))>NATIVE?"apk":"new";
  }
  public void install(Progress p) throws Exception {
    String j=latest; if(j==null){ check(); j=latest; } int b=build(j); long size=Long.parseLong(num(j,"size")); String sum=str(j,"sha256");
    File z=new File(dir,"download.zip"),tmp=new File(dir,"unpack"); wipe(tmp);
    IOException last=null; boolean got=false;
    for(int i=0;i<bases.length&&!got;i++) try{
      MessageDigest md=MessageDigest.getInstance("SHA-256");
      OutputStream o=new java.security.DigestOutputStream(new FileOutputStream(z),md); try{ get(bases[(at+i)%bases.length]+"design.zip?b="+b+"-"+sum,o,MAX,size,p); } finally{ o.close(); }
      StringBuilder h=new StringBuilder(); for(byte x:md.digest()) h.append(String.format("%02x",x));
      if(!h.toString().equals(sum)) throw new IOException("checksum"); got=true;
    }catch(IOException e){ last=e; }
    if(!got){ z.delete(); throw last; }
    unzip(z,tmp); z.delete(); if(!new File(tmp,"index.html").isFile()) throw new IOException("no page");
    File to=new File(dir,"design-"+b); wipe(to); if(!tmp.renameTo(to)) throw new IOException("move");
    int old=read("current"); write("tries",0); write("current",b);
    File[] fs=dir.listFiles(); if(fs!=null) for(File f:fs) if(f.getName().startsWith("design-")&&!f.equals(to)&&!f.getName().equals("design-"+old)) wipe(f);
  }
  static void unzip(File z,File to) throws IOException {
    String root=to.getCanonicalPath()+File.separator; long total=0; byte[] b=new byte[16384]; ZipInputStream in=new ZipInputStream(new FileInputStream(z));
    try{ ZipEntry e; while((e=in.getNextEntry())!=null){ File f=new File(to,e.getName()); if(!f.getCanonicalPath().startsWith(root)) throw new IOException("path"); if(e.isDirectory()){ f.mkdirs(); continue; }
      f.getParentFile().mkdirs(); OutputStream o=new FileOutputStream(f); try{ int n; while((n=in.read(b))>0){ total+=n; if(total>MAX) throw new IOException("size"); o.write(b,0,n); } } finally{ o.close(); } } } finally{ in.close(); }
  }
  static void get(String u,OutputStream o,long max,long size,Progress p) throws IOException {
    HttpURLConnection c=(HttpURLConnection)new URL(u).openConnection(); c.setConnectTimeout(12000); c.setReadTimeout(20000); c.setUseCaches(false);
    try{ if(c.getResponseCode()!=200) throw new IOException("http "+c.getResponseCode()); InputStream in=c.getInputStream(); byte[] b=new byte[16384]; long t=0; int n,last=-1;
      while((n=in.read(b))>0){ t+=n; if(t>max) throw new IOException("size"); o.write(b,0,n); if(p!=null&&size>0){ int q=(int)Math.min(100,t*100/size); if(q!=last){ last=q; p.at(q); } } } } finally{ c.disconnect(); }
  }
  static void wipe(File f){ File[] k=f.listFiles(); if(k!=null) for(File x:k) wipe(x); f.delete(); }
}
