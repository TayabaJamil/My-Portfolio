import { DEFAULT_PIVOTS } from '../hooks/useCharacterGuide';

const VISEME_OPTIONS = ['auto', 'neutral', 'closed', 'wide', 'round', 'open'];

export default function CharacterDebugPanel({
  isSpeaking,
  soundEnabled,
  testViseme,
  setTestViseme,
  pivots,
  setPivots,
  resetPivots,
  onForceSpeak,
  onStopSpeech,
  onReplayWave,
}) {
  const updatePivot = (key, value) => {
    setPivots((prev) => ({ ...prev, [key]: Number(value) }));
  };

  return (
    <aside className="char-debug-panel" aria-label="Character animation debug controls">
      <div className="char-debug-header">
        <strong>SVG Character Debug</strong>
        <span className="char-debug-badge">{isSpeaking ? 'Speaking' : 'Idle'}</span>
      </div>

      <div className="char-debug-actions">
        <button type="button" className="char-debug-btn is-primary" onClick={onForceSpeak}>
          Force Speak
        </button>
        <button type="button" className="char-debug-btn" onClick={onStopSpeech}>
          Stop
        </button>
        <button type="button" className="char-debug-btn" onClick={onReplayWave}>
          Replay Wave
        </button>
      </div>

      <div className="char-debug-row">
        <span className="char-debug-label">Mouth Viseme ({testViseme})</span>
        <div className="char-debug-pills">
          {VISEME_OPTIONS.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setTestViseme(v)}
              className={`char-debug-pill ${testViseme === v ? 'is-active' : ''}`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="char-debug-sliders">
        <label>
          <span>Eye Range: {Number(pivots.eyeRange ?? 1).toFixed(2)}x (±{(8.8 * Number(pivots.eyeRange ?? 1)).toFixed(1)}px)</span>
          <input
            type="range"
            min="0.5"
            max="1.35"
            step="0.05"
            value={pivots.eyeRange ?? 1}
            onChange={(e) => updatePivot('eyeRange', e.target.value)}
          />
        </label>
        <label>
          <span>Eye Speed: {pivots.eyeSpeed ?? 24}</span>
          <input
            type="range"
            min="6"
            max="40"
            step="1"
            value={pivots.eyeSpeed ?? 24}
            onChange={(e) => updatePivot('eyeSpeed', e.target.value)}
          />
        </label>
        <label>
          <span>Eye Y: {pivots.eyeOffsetY}px</span>
          <input
            type="range"
            min="-8"
            max="8"
            step="1"
            value={pivots.eyeOffsetY}
            onChange={(e) => updatePivot('eyeOffsetY', e.target.value)}
          />
        </label>
        <label>
          <span>Eyelid Y: {pivots.eyelidOffsetY}px</span>
          <input
            type="range"
            min="-8"
            max="8"
            step="1"
            value={pivots.eyelidOffsetY}
            onChange={(e) => updatePivot('eyelidOffsetY', e.target.value)}
          />
        </label>
        <label>
          <span>Mouth Y: {pivots.mouthOffsetY}px</span>
          <input
            type="range"
            min="-8"
            max="8"
            step="1"
            value={pivots.mouthOffsetY}
            onChange={(e) => updatePivot('mouthOffsetY', e.target.value)}
          />
        </label>
        <label>
          <span>Right Shoulder X/Y: {pivots.rightShoulderX}, {pivots.rightShoulderY}</span>
          <div className="char-debug-pair">
            <input
              type="range"
              min="115"
              max="165"
              value={pivots.rightShoulderX}
              onChange={(e) => updatePivot('rightShoulderX', e.target.value)}
            />
            <input
              type="range"
              min="210"
              max="260"
              value={pivots.rightShoulderY}
              onChange={(e) => updatePivot('rightShoulderY', e.target.value)}
            />
          </div>
        </label>
        <label>
          <span>Right Elbow X/Y: {pivots.rightElbowX}, {pivots.rightElbowY}</span>
          <div className="char-debug-pair">
            <input
              type="range"
              min="85"
              max="135"
              value={pivots.rightElbowX}
              onChange={(e) => updatePivot('rightElbowX', e.target.value)}
            />
            <input
              type="range"
              min="270"
              max="325"
              value={pivots.rightElbowY}
              onChange={(e) => updatePivot('rightElbowY', e.target.value)}
            />
          </div>
        </label>
        <label>
          <span>Left Shoulder X/Y: {pivots.leftShoulderX}, {pivots.leftShoulderY}</span>
          <div className="char-debug-pair">
            <input
              type="range"
              min="195"
              max="245"
              value={pivots.leftShoulderX}
              onChange={(e) => updatePivot('leftShoulderX', e.target.value)}
            />
            <input
              type="range"
              min="210"
              max="260"
              value={pivots.leftShoulderY}
              onChange={(e) => updatePivot('leftShoulderY', e.target.value)}
            />
          </div>
        </label>
      </div>

      <div className="char-debug-footer">
        <span>Sound: {soundEnabled ? 'ON' : 'OFF'}</span>
        <button
          type="button"
          className="char-debug-btn"
          onClick={() => {
            resetPivots();
            setTestViseme('auto');
          }}
        >
          Reset Pivots ({DEFAULT_PIVOTS.mouthOffsetY})
        </button>
      </div>
    </aside>
  );
}
