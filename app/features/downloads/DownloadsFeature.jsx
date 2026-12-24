'use client';

import { useTranslation } from 'react-i18next';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import DownloadSelector from './DownloadSelector';
import { getPublicReleaseAssets } from '../../../lib/release-assets';

function formatDate(value, language) {
  return new Intl.DateTimeFormat(language, { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(value));
}

function ReleasePanel({ release, preview = false }) {
  const { t, i18n } = useTranslation();
  const assets = getPublicReleaseAssets(release);
  if (!release) return null;

  return <section className={`box release-panel${preview ? ' release-panel--preview' : ''}`}>
    <div className="box__header">{preview ? t('downloads.previewTitle') : t('downloads.stableTitle')}</div>
    <div className="box__content">
      <h2>{release.name || release.tag_name}</h2>
      <p className="release-meta">{t('downloads.released')} {formatDate(release.published_at, i18n.language)} · <a href={release.html_url} target="_blank" rel="noreferrer">{t('downloads.viewReleaseGithub')}</a></p>
      {preview && <>
        <p className="release-preview__warning" role="note">{t('downloads.previewWarning')}</p>
        <p className="release-preview__migration">{t('downloads.migrationGuide')}</p>
      </>}
      <p className="download-intro">{preview ? t('downloads.previewDescription') : t('downloads.description')}</p>
      {assets.length ? <DownloadSelector assets={assets} /> : <p>{t('downloads.noFilesYet')}</p>}
      <details className="release-notes">
        <summary>{t('downloads.releaseNotes')}</summary>
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{release.body || t('downloads.noReleaseNotes')}</ReactMarkdown>
      </details>
    </div>
  </section>;
}

export default function DownloadsFeature({ stableRelease, previewRelease }) {
  const { t } = useTranslation();
  return <div className="downloads-main">
    {stableRelease ? <ReleasePanel release={stableRelease} /> : <section className="box"><div className="box__header">{t('downloads.stableTitle')}</div><div className="box__content"><div className="release-empty" role="status"><h2>{t('downloads.unavailableTitle')}</h2><p>{t('downloads.unavailableDesc')}</p><a href="https://github.com/Crew-Awesome/Weekbox/releases" target="_blank" rel="noreferrer" className="btn">{t('downloads.viewReleasesGithub')}</a></div></div></section>}
    {previewRelease && <ReleasePanel release={previewRelease} preview />}
  </div>;
}
