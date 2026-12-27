package com.tjwaal.prototype;
import java.io.*;
public class UpdaterTest {
  static void ok(String n,boolean c){ System.out.println((c?"ok   ":"FAIL ")+n); if(!c) System.exit(1); }
  public static void main(String[] a) throws Exception {
    File d=new File(a[0]); String base=a[1]; int b=Integer.parseInt(a[2]); final int[] last={0};
    Updater u=new Updater(d,b-1,base);
    ok("first start uses the design in the APK",u.start()==null);
    ok("finds the new design",u.check().equals("new"));
    u.install(new Updater.Progress(){public void at(int p){last[0]=p;}}); ok("downloads to 100%",last[0]==100);
    File p=u.start(); ok("opens the new design",p!=null&&p.isFile()&&new File(p.getParentFile(),"img").list().length>10); u.ready();
    ok("then says latest",u.check().equals("latest")); ok("survives restart",new Updater(d,b-1,base).start()!=null);
    u.start(); ok("a design that never starts is dropped",u.start()==null); ok("and is not offered again",u.check().equals("latest"));
    ok("a newer APK wins",new Updater(d,b,base).start()==null);
    try{ new Updater(new File(a[0]+"-x"),0,base+"missing/").check(); ok("missing file is an error",false); }catch(IOException e){ ok("missing file is an error",true); }
    ok("a blocked address falls back to the next",new Updater(new File(a[0]+"-z"),b-1,"https://blocked.invalid/ "+base).check().equals("new"));
    Updater f=new Updater(new File(a[0]+"-w"),b-1,"https://blocked.invalid/ "+base); f.at=0; f.install(null); ok("and downloads from it",f.start()!=null);
    Updater t=new Updater(new File(a[0]+"-y"),b-1,base); t.check(); t.latest=t.latest.replaceAll("\"sha256\": *\"..","\"sha256\": \"zz"); try{ t.install(null); ok("damaged download is refused",false); }catch(IOException e){ ok("damaged download is refused",t.start()==null); }
  }
}
