import { useAppStore } from '../../stores/appStore';
import { CITIES } from '../../data/cities';
import { t } from '../../i18n/translations';
import { Bot, RefreshCw } from 'lucide-react';

export function AIBrief() {
    const { language, selectedCity, getAIBrief } = useAppStore();

    const cityName = selectedCity
        ? CITIES.find(c => c.id === selectedCity)?.name ?? 'Delhi'
        : 'Delhi';

    const brief = getAIBrief(cityName);
    const text = brief ? brief[language] || brief.en : null;

    if (!text) {
        return (
            <div className="panel-card">
                <div className="panel-card-header">
                    <span>🤖 {t('aiBrief', language)}</span>
                </div>
                <div className="p-4 text-center" style={{ color: 'var(--color-text-muted)' }}>
                    <Bot size={24} className="mx-auto mb-2 opacity-50" />
                    <p className="text-xs">
                        {language === 'hi' ? 'इस शहर के लिए AI ब्रीफ़ उपलब्ध नहीं है' : 'AI Brief not available for this city'}
                    </p>
                    <p className="text-[10px] mt-1">
                        {language === 'hi' ? 'दिल्ली, मुंबई या बेंगलुरु चुनें' : 'Select Delhi, Mumbai, or Bengaluru'}
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="panel-card">
            <div className="panel-card-header">
                <span>🤖 {t('aiBrief', language)}</span>
                <div className="flex items-center gap-1.5">
                    <span className="text-[10px]" style={{
                        color: 'var(--color-accent-saffron)',
                        fontFamily: 'var(--font-family-mono)',
                    }}>
                        Groq · Llama 3.1
                    </span>
                    <RefreshCw size={12} className="cursor-pointer opacity-60 hover:opacity-100 transition-opacity" style={{ color: 'var(--color-text-muted)' }} />
                </div>
            </div>
            <div className="p-4 space-y-3 max-h-[260px] overflow-y-auto">
                {text.split('\n\n').map((para, i) => (
                    <p key={i} className="text-xs leading-relaxed" style={{
                        color: 'var(--color-text-secondary)',
                        fontFamily: language === 'hi' ? 'var(--font-family-hindi)' : 'var(--font-family-primary)',
                    }}>
                        {para}
                    </p>
                ))}
                <div className="pt-2 border-t flex items-center justify-between" style={{ borderColor: 'var(--color-border)' }}>
                    <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>
                        {language === 'hi' ? 'अंतिम अपडेट: 12 मिनट पहले' : 'Last updated: 12 minutes ago'}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded" style={{
                        background: 'rgba(249,115,22,0.1)',
                        color: 'var(--color-accent-saffron)',
                    }}>
                        {cityName}
                    </span>
                </div>
            </div>
        </div>
    );
}
