import {
  Maximize2,
  Minimize2,
  Minus,
  Move,
  Play,
  Plus,
  RotateCcw,
  Square,
  UserRound,
  Volume2,
  VolumeX,
} from 'lucide-react';
import SvgCharacter from './SvgCharacter';
import CharacterDebugPanel from './CharacterDebugPanel';

export default function CharacterGuideWidget({ guide, onSpeakCurrent }) {
  const {
    widgetRef,
    svgRefs,
    layout,
    isDragging,
    startDrag,
    startResize,
    stepSize,
    handleCtrlWheel,
    handleTouchStartPinch,
    handleTouchMovePinch,
    handleTouchEndPinch,
    resetLayout,
    toggleFullBody,
    toggleMinimized,
    soundEnabled,
    toggleSound,
    isSpeaking,
    activeSpeech,
    stop,
    forceSpeakSample,
    showWaveBubble,
    triggerWave,
    debugMode,
    pivots,
    setPivots,
    resetPivots,
    testViseme,
    setTestViseme,
  } = guide;

  const widgetHeight = Math.round((layout.width * 4) / 3);
  const compactToolbar = layout.width < 270;

  return (
    <>
      {debugMode && (
        <CharacterDebugPanel
          isSpeaking={isSpeaking}
          soundEnabled={soundEnabled}
          testViseme={testViseme}
          setTestViseme={setTestViseme}
          pivots={pivots}
          setPivots={setPivots}
          resetPivots={resetPivots}
          onForceSpeak={forceSpeakSample}
          onStopSpeech={stop}
          onReplayWave={triggerWave}
        />
      )}

      {layout.minimized ? (
        <div
          ref={widgetRef}
          className={`svg-guide-bubble-wrap ${isDragging ? 'is-dragging' : ''}`}
          style={{ left: `${layout.x}px`, top: `${layout.y}px` }}
          onPointerDown={startDrag}
          role="region"
          aria-label="Minimized interactive character guide"
        >
          <button
            type="button"
            className="svg-minimized-bubble"
            onClick={toggleMinimized}
            aria-label="Expand character guide"
            title="Expand character guide"
          >
            <SvgCharacter
              fullBody={false}
              refs={svgRefs}
              pivots={pivots}
              className="svg-bubble-portrait"
            />
          </button>
        </div>
      ) : (
        <aside
          ref={widgetRef}
          className={`svg-guide-widget ${isDragging ? 'is-dragging' : ''} ${
            compactToolbar ? 'is-compact' : ''
          }`}
          style={{
            left: `${layout.x}px`,
            top: `${layout.y}px`,
            width: `${layout.width}px`,
            height: `${widgetHeight}px`,
          }}
          onWheel={handleCtrlWheel}
          onTouchStart={handleTouchStartPinch}
          onTouchMove={handleTouchMovePinch}
          onTouchEnd={handleTouchEndPinch}
          aria-label="Interactive illustrated character guide"
        >
          {/* Floating drag + corner resize pills (top corners of widget, non-blocking outside) */}
          <div className="svg-top-grips">
            <button
              type="button"
              className="svg-resize-handle"
              data-no-drag="true"
              onPointerDown={startResize}
              aria-label="Drag corner to resize character"
              title="Drag to resize (or use Ctrl+Scroll / +/-)"
            >
              ↖
            </button>
            <span
              className="svg-drag-pill"
              onPointerDown={startDrag}
              title="Drag character anywhere"
              aria-label="Drag to move character"
            >
              <Move size={11} />
            </span>
          </div>

          {/* Floating "Hello, I'm Tayaba" wave greeting bubble */}
          {showWaveBubble && (
            <div className="svg-wave-bubble" role="status" aria-live="polite">
              Hello, I&apos;m Tayaba
            </div>
          )}

          {/* Transparent stage holding inline SVG character (visiblePainted clicks drag cleanly) */}
          <div className="svg-character-stage" onPointerDown={startDrag}>
            <SvgCharacter
              fullBody={layout.fullBody}
              refs={svgRefs}
              pivots={pivots}
            />
          </div>

          {/* Live synchronized subtitle strip when speaking */}
          {isSpeaking && activeSpeech?.text && (
            <div className="svg-subtitle-card" role="status" aria-live="polite">
              <span className="svg-subtitle-title">{activeSpeech.title}</span>
              <p className="svg-subtitle-text">{activeSpeech.text}</p>
            </div>
          )}

          {/* Interactive toolbar strictly BELOW the SVG (never overlaps face/body) */}
          <div className="svg-widget-toolbar" data-no-drag="true">
            <button
              type="button"
              onClick={toggleSound}
              className={`svg-ctrl-btn ${soundEnabled ? 'is-on' : 'is-off'}`}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Turn voice off' : 'Turn voice on'}
              title={soundEnabled ? 'Mute / turn voice off' : 'Enable voice'}
            >
              {soundEnabled ? <Volume2 size={12} /> : <VolumeX size={12} />}
              {!compactToolbar && <span>{soundEnabled ? 'ON' : 'OFF'}</span>}
            </button>

            <button
              type="button"
              onClick={isSpeaking ? stop : onSpeakCurrent}
              className="svg-ctrl-btn is-primary"
              aria-label={isSpeaking ? 'Stop speaking' : 'Speak current section'}
              title={isSpeaking ? 'Stop speaking' : 'Speak current section'}
            >
              {isSpeaking ? <Square size={11} /> : <Play size={11} />}
              {!compactToolbar && <span>{isSpeaking ? 'Stop' : 'Speak'}</span>}
            </button>

            <button
              type="button"
              onClick={() => stepSize(-28)}
              className="svg-ctrl-icon-btn"
              aria-label="Decrease character size"
              title="Smaller"
            >
              <Minus size={13} />
            </button>

            <button
              type="button"
              onClick={() => stepSize(28)}
              className="svg-ctrl-icon-btn"
              aria-label="Increase character size"
              title="Larger"
            >
              <Plus size={13} />
            </button>

            <button
              type="button"
              onClick={toggleFullBody}
              className={`svg-ctrl-icon-btn ${layout.fullBody ? 'is-on' : ''}`}
              aria-pressed={layout.fullBody}
              aria-label={
                layout.fullBody ? 'Switch to upper body view' : 'Switch to full body view'
              }
              title={layout.fullBody ? 'Upper body view' : 'Full body view'}
            >
              {layout.fullBody ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            </button>

            <button
              type="button"
              onClick={resetLayout}
              className="svg-ctrl-icon-btn"
              aria-label="Reset position and size"
              title="Reset position and size"
            >
              <RotateCcw size={13} />
            </button>

            <button
              type="button"
              onClick={toggleMinimized}
              className="svg-ctrl-icon-btn"
              aria-label="Minimize character guide"
              title="Minimize to bubble"
            >
              <UserRound size={13} />
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
