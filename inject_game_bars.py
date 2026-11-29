import os
import glob

games_dir = r'D:\ProgVision-Web-Playables\games'

overlay_html = '''
<!-- ProgVision Official Game Topbar Overlay -->
<div id="pv-game-bar" style="position:fixed;top:0;left:0;right:0;height:44px;background:#ffffff;border-bottom:1px solid #E3E8F0;display:flex;align-items:center;justify-content:space-between;padding:0 14px;z-index:999999;font-family:Inter,system-ui,-apple-system,sans-serif;box-sizing:border-box;box-shadow:0 1px 3px rgba(0,0,0,0.04);">
  <div style="display:flex;align-items:center;gap:10px;">
    <a href="/" target="_self" style="display:flex;align-items:center;gap:5px;font-size:13px;font-weight:600;color:#1F5FA8;text-decoration:none;padding:5px 10px;border-radius:8px;background:#F7F9FC;border:1px solid #E3E8F0;">
      <span>&larr;</span> All games
    </a>
    <div style="display:flex;align-items:center;gap:6px;">
      <img src="/assets/logo.png" alt="ProgVision" style="width:22px;height:22px;border-radius:50%;object-fit:contain;" />
      <span style="font-size:13px;font-weight:700;color:#0F1B33;">ProgVision</span>
      <span style="font-size:9px;font-weight:800;letter-spacing:1px;color:#F26A1B;background:#FFF1E7;padding:1px 5px;border-radius:4px;">GAMES</span>
    </div>
  </div>
  <div style="display:flex;align-items:center;gap:8px;">
    <button id="pv-mute-btn" type="button" onclick="window.pvToggleMute && window.pvToggleMute()" style="font-size:12px;font-weight:600;color:#5B6779;background:#F7F9FC;border:1px solid #E3E8F0;padding:4px 10px;border-radius:8px;cursor:pointer;">&#128266; Sound</button>
    <button id="pv-restart-btn" type="button" onclick="window.location.reload()" style="font-size:12px;font-weight:600;color:#5B6779;background:#F7F9FC;border:1px solid #E3E8F0;padding:4px 10px;border-radius:8px;cursor:pointer;">&#8635; Restart</button>
  </div>
</div>
<script>
  window.pvToggleMute = function() {
    var key = 'progvision-sound-on';
    try {
      var cur = localStorage.getItem(key);
      var next = (cur === 'off') ? 'on' : 'off';
      localStorage.setItem(key, next);
      var btn = document.getElementById('pv-mute-btn');
      if (btn) btn.innerHTML = (next === 'off') ? '&#128263; Muted' : '&#128266; Sound';
    } catch(e){}
  };
</script>
<style>
  body { padding-top: 44px !important; box-sizing: border-box !important; }
</style>
'''

for game in os.listdir(games_dir):
    game_path = os.path.join(games_dir, game)
    if not os.path.isdir(game_path):
        continue
    index_file = os.path.join(game_path, 'index.html')
    if os.path.exists(index_file):
        with open(index_file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        if 'id="pv-game-bar"' not in content:
            if '<body' in content:
                body_idx = content.find('>', content.find('<body')) + 1
                content = content[:body_idx] + '\n' + overlay_html + '\n' + content[body_idx:]
                with open(index_file, 'w', encoding='utf-8') as f:
                    f.write(content)
                print(f'Injected topbar into games/{game}')
            else:
                print(f'No <body> found in games/{game}')
        else:
            print(f'games/{game} already has topbar')
