import { useAppStore } from '../../stores/appStore';
import clsx from 'clsx';

export function LanguageToggle() {
    const { language, setLanguage } = useAppStore();
    return (
        <div className="flex items-center rounded-lg overflow-hidden border" style={{ borderColor: 'var(--color-border)' }}>
            <button
                onClick={() => setLanguage('en')}
                className={clsx('px-2.5 py-1.5 text-xs font-semibold transition-all')}
                style={{
                    background: language === 'en' ? 'var(--color-accent-saffron)' : 'var(--color-bg-surface)',
                    color: language === 'en' ? 'white' : 'var(--color-text-secondary)',
                }}
            >
                EN
            </button>
            <button
                onClick={() => setLanguage('hi')}
                className={clsx('px-2.5 py-1.5 text-xs font-semibold transition-all')}
                style={{
                    background: language === 'hi' ? 'var(--color-accent-saffron)' : 'var(--color-bg-surface)',
                    color: language === 'hi' ? 'white' : 'var(--color-text-secondary)',
                    fontFamily: 'var(--font-family-hindi)',
                }}
            >
                हि
            </button>
        </div>
    );
}
