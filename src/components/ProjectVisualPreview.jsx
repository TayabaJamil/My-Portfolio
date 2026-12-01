import { useState } from 'react';
import {
  Bot,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  GitBranch,
  Mail,
  MessageSquare,
  Sparkles,
  Webhook,
} from 'lucide-react';

function AutomationVisual({ theme }) {
  if (theme === 'ai-pipeline') {
    return (
      <div className="workflow-visual">
        <div className="workflow-grid-bg" />
        <div className="workflow-header-tag">
          <Sparkles size={12} />
          <span>n8n × Google Gemini AI Pipeline</span>
        </div>
        <div className="workflow-nodes">
          <div className="wf-node">
            <Webhook size={16} />
            <span>PDF Webhook</span>
          </div>
          <div className="wf-connector">
            <span className="wf-packet" />
          </div>
          <div className="wf-node highlight">
            <Bot size={16} />
            <span>Gemini Scoring</span>
          </div>
          <div className="wf-connector">
            <span className="wf-packet delay" />
          </div>
          <div className="wf-node-stack">
            <div className="wf-mini-node">
              <Mail size={13} />
              <span>Gmail Report</span>
            </div>
            <div className="wf-mini-node">
              <FileSpreadsheet size={13} />
              <span>Sheets Log</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'jira-slack') {
    return (
      <div className="workflow-visual">
        <div className="workflow-grid-bg" />
        <div className="workflow-header-tag">
          <CheckCircle2 size={12} />
          <span>Automated QA Retest Flow</span>
        </div>
        <div className="workflow-nodes">
          <div className="wf-node">
            <CheckCircle2 size={16} />
            <span>Bug Resolved</span>
          </div>
          <div className="wf-connector">
            <span className="wf-packet" />
          </div>
          <div className="wf-node highlight">
            <Sparkles size={16} />
            <span>n8n Trigger</span>
          </div>
          <div className="wf-connector">
            <span className="wf-packet delay" />
          </div>
          <div className="wf-node-stack">
            <div className="wf-mini-node">
              <CheckCircle2 size={13} />
              <span>Jira Retest</span>
            </div>
            <div className="wf-mini-node">
              <MessageSquare size={13} />
              <span>Slack Alert</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="workflow-visual">
      <div className="workflow-grid-bg" />
      <div className="workflow-header-tag">
        <GitBranch size={12} />
        <span>OneZapp Agile Release Ops</span>
      </div>
      <div className="workflow-nodes">
        <div className="wf-node">
          <GitBranch size={16} />
          <span>Feature Branches</span>
        </div>
        <div className="wf-connector">
          <span className="wf-packet" />
        </div>
        <div className="wf-node highlight">
          <CheckCircle2 size={16} />
          <span>Jira Sprint</span>
        </div>
        <div className="wf-connector">
          <span className="wf-packet delay" />
        </div>
        <div className="wf-node">
          <Sparkles size={16} />
          <span>Release Ready</span>
        </div>
      </div>
    </div>
  );
}

export default function ProjectVisualPreview({ project }) {
  const [imgError, setImgError] = useState(false);

  if (!project.image || imgError) {
    return <AutomationVisual theme={project.visualTheme} />;
  }

  const displayHost = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : project.title.toLowerCase();

  return (
    <div className="browser-mockup-frame">
      <div className="browser-mockup-bar">
        <div className="browser-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="browser-url-pill">{displayHost}</div>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="browser-open-icon"
            title={`Open ${project.title}`}
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink size={12} />
          </a>
        )}
      </div>
      <div className="browser-viewport">
        <img
          src={project.image}
          alt={`${project.title} storefront visual preview`}
          className="browser-preview-img"
          loading="lazy"
          onError={() => setImgError(true)}
        />
        <div className="browser-viewport-sheen" />
      </div>
    </div>
  );
}
