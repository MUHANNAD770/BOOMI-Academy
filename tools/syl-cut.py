# يقصّ تسجيلًا بشريًا للحروف بحركاتها (أَ أُ إِ، بَ بُ بِ … يَ يُ يِ: 84 مقطعًا بالترتيب: فتحة ثم ضمة ثم كسرة)
# إلى audio/syl/<رقم الحرف>_<a|u|i>.mp3، ورقم الحرف موضعه في 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي' (الألف = 0).
# الاستعمال: python3 tools/syl-cut.py recording.aac   (يحتاج ffmpeg و praat-parselmouth)
# يقسم التسجيل بالشدة (عتبة 25dB تحت الذروة، ودمج الفجوات الأقصر من 0.06 ث)، ويجب أن يخرج 84 مقطعًا بالضبط؛
# وإلا فعدّل العتبة أو قسّم المقاطع الملتصقة يدويًا قبل القص.
import parselmouth, subprocess, sys, os
src = sys.argv[1]; th = float(sys.argv[2]) if len(sys.argv) > 2 else 25; gap = 0.06
w = '/tmp/_syl.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ac', '1', '-ar', '16000', w], check=True)
it = parselmouth.Sound(w).to_intensity(time_step=0.01); v = it.values[0]; t = it.xs(); on = v > v.max() - th
segs, st = [], None
for i, x in enumerate(on):
    if x and st is None: st = i
    if not x and st is not None: segs.append([t[st], t[i]]); st = None
m = []
for a, b in segs:
    if m and a - m[-1][1] < gap: m[-1][1] = b
    else: m.append([a, b])
m = [x for x in m if x[1] - x[0] > 0.08]
if len(m) != 84: sys.exit(f'{len(m)} مقطعًا بدل 84: عدّل العتبة أو القص يدويًا')
out = os.path.join(os.path.dirname(__file__), '..', 'audio', 'syl'); os.makedirs(out, exist_ok=True)
for n, (a, b) in enumerate(m):
    ci, vi = divmod(n, 3); s = max(0, a - 0.07); d = b - s + 0.10
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{s:.3f}', '-t', f'{d:.3f}', '-i', src,
                    '-af', f'afade=t=in:d=0.02,afade=t=out:st={d - 0.04:.3f}:d=0.04,loudnorm=I=-18:TP=-2,apad=pad_dur=0.1',
                    '-ac', '1', '-ar', '24000', '-b:a', '64k', os.path.join(out, f'{ci}_{"aui"[vi]}.mp3')], check=True)
print('84 مقطعًا في audio/syl')
