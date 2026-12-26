import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));os.makedirs('tests/shots',exist_ok=True)
import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
  for v in('',):
    pg=b.new_page(viewport={'width':1050,'height':930},device_scale_factor=1);e=[];pg.on('pageerror',lambda x:e.append(str(x)));pg.goto('file://'+os.path.abspath('dist/iphone-preview.html'));pg.wait_for_timeout(1700);pg.screenshot(path=f'tests/shots/preview-a.png');pg.wait_for_timeout(3000)
    f=[x for x in pg.frames if x!=pg.main_frame][0];f.evaluate("A.guestIn()");pg.wait_for_timeout(1000);pg.screenshot(path=f'tests/shots/preview-b.png');print(v,e)
