"""Makes src/fonts/arabic.woff2: Alexandria (OFL) with a lighter weight range.
The app asks for 400 to 900; Arabic then draws at LOW to HIGH, so it sits level with the Latin text.
Needs: pip install fonttools brotli"""
import os;os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
LOW,HIGH=310,595
f=TTFont('node_modules/@fontsource-variable/alexandria/files/alexandria-arabic-wght-normal.woff2')
f=instancer.instantiateVariableFont(f,{'wght':(LOW,LOW,HIGH)})
a=f['fvar'].axes[0];a.minValue=a.defaultValue=400;a.maxValue=900;f['fvar'].instances=[]
if 'STAT' in f:del f['STAT']
f.flavor='woff2';f.save('src/fonts/arabic.woff2');print(os.path.getsize('src/fonts/arabic.woff2')//1024,'KB')
