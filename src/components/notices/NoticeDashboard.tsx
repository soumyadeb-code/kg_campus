import { useMemo, useState } from 'react';
import { ArrowLeft, ChevronRight, Megaphone } from 'lucide-react';
import { useCampus } from '../../context/CampusContext';
import type { NoticeCategory, NoticeItem } from '../../types/campus';
import { ModalShell } from '../ui/ModalShell';

type FilterKey = 'all' | NoticeCategory;

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'homework', label: 'Homework' },
  { key: 'topic', label: 'Topic Cover' },
  { key: 'bills', label: 'Bills' },
  { key: 'circular', label: 'Circulars' },
];

export function NoticeDashboard() {
  const { notices, unreadNoticeCount, markNoticeRead, markAllNoticesRead, navigate, goBack } =
    useCampus();
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedCircular, setSelectedCircular] = useState<NoticeItem | null>(null);

  const groupedNotices = useMemo(() => {
    const filtered = filter === 'all' ? notices : notices.filter((n) => n.category === filter);
    const map = new Map<string, NoticeItem[]>();
    filtered.forEach((item) => {
      const existing = map.get(item.dateGroup) || [];
      existing.push(item);
      map.set(item.dateGroup, existing);
    });
    return Array.from(map.entries());
  }, [filter, notices]);

  const handleNoticeClick = (item: NoticeItem) => {
    if (item.unread) {
      markNoticeRead(item.id);
    }
    if (item.targetRoute) {
      navigate(item.targetRoute);
    } else {
      setSelectedCircular(item);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Page Header */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={goBack}
            aria-label="Go back"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant transition-colors shrink-0"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="flex flex-col gap-0.5 min-w-0">
            <div className="flex items-center gap-2.5">
              <h1 className="font-headline font-semibold text-2xl text-light-on-surface dark:text-dark-on-surface">
                Notices
              </h1>
              {unreadNoticeCount > 0 && (
                <span className="text-xs font-semibold text-error tabular-nums whitespace-nowrap">
                  {unreadNoticeCount} Unread
                </span>
              )}
            </div>
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              Homework, Topic Cover, Bills &amp; Updates
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={markAllNoticesRead}
          disabled={unreadNoticeCount === 0}
          className="text-xs font-semibold text-light-on-primary-container dark:text-dark-on-primary-container bg-light-primary-container dark:bg-dark-primary-container px-3.5 py-2 rounded-full hover:opacity-90 disabled:opacity-45 transition-opacity shrink-0 whitespace-nowrap"
        >
          Mark Read
        </button>
      </header>

      {/* Filter Tabs */}
      <div
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
        role="tablist"
        aria-label="Notice categories"
      >
        {FILTER_TABS.map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 rounded-full text-xs font-semibold shrink-0 whitespace-nowrap transition-colors ${
                active
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Grouped Notices */}
      {groupedNotices.length === 0 ? (
        <div className="p-8 rounded-2xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-center">
          <p className="text-sm font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            No notices found in this category.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {groupedNotices.map(([groupTitle, items]) => (
            <section key={groupTitle} className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline font-semibold text-base text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {groupTitle}
                </h2>
                <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {items.length} {items.length === 1 ? 'Update' : 'Updates'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {items.map((item) => {
                  const toneText =
                    item.badgeTone === 'error'
                      ? 'text-error'
                      : item.badgeTone === 'warning'
                      ? 'text-warning'
                      : 'text-light-on-primary-container dark:text-dark-primary';

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNoticeClick(item)}
                      className={`p-4 rounded-xl bg-light-surface dark:bg-dark-surface border flex flex-col gap-2 text-left transition-colors hover:border-light-primary dark:hover:border-dark-primary ${
                        item.unread
                          ? 'border-light-primary/40 dark:border-dark-primary/40 shadow-sm'
                          : 'border-light-outline dark:border-dark-outline'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <div className="flex items-center gap-2 text-xs">
                          <span className={`font-semibold ${toneText}`}>{item.badgeLabel}</span>
                          <span aria-hidden="true" className="text-light-outline-variant">·</span>
                          <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                            {item.unread ? 'Unread' : 'Read'}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums shrink-0">
                          {item.metaRight}
                        </span>
                      </div>

                      <div className="flex items-start justify-between gap-2 w-full">
                        <h3 className="font-semibold text-sm sm:text-base text-light-on-surface dark:text-dark-on-surface leading-snug">
                          {item.title}
                        </h3>
                        <ChevronRight className="w-4 h-4 text-light-on-surface-variant shrink-0 mt-0.5" aria-hidden="true" />
                      </div>

                      <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                        {item.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Circular Detail Modal */}
      <ModalShell
        open={Boolean(selectedCircular)}
        onClose={() => setSelectedCircular(null)}
        title={selectedCircular?.title || 'Circular'}
        subtitle={
          selectedCircular ? `${selectedCircular.metaRight} · ${selectedCircular.dateGroup}` : ''
        }
        icon={<Megaphone className="w-5 h-5" />}
      >
        {selectedCircular && (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-light-on-surface dark:text-dark-on-surface leading-relaxed">
              {selectedCircular.fullText || selectedCircular.summary}
            </p>
            <button
              type="button"
              onClick={() => setSelectedCircular(null)}
              className="w-full py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Close Circular
            </button>
          </div>
        )}
      </ModalShell>
    </div>
  );
}
