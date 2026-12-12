# إزالة الضوضاء من تسجيل الحروف بحركاتها قبل القص (DeepFilterNet3، مجاني ومفتوح المصدر، 48 kHz):
#   ffmpeg -i recording.aac -ac 1 -ar 48000 src48.wav
#   python3 tools/audio/syl-denoise.py src48.wav enh48.wav <مجلد نموذج DeepFilterNet3>
#   ثم python3 tools/audio/syl-cut.py enh48.wav   (القص، ورفع وضوح الصوت وتوحيد ارتفاعه)
import sys,numpy as np,soundfile as sf,torch
from df.enhance import enhance, init_df
m,st,_=init_df(sys.argv[3])
a,sr=sf.read(sys.argv[1],dtype='float32');assert sr==48000
y=enhance(m,st,torch.from_numpy(a)[None],atten_lim_db=None)
sf.write(sys.argv[2],y[0].numpy(),48000);print('ok',len(a)/sr)
