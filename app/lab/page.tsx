// app/lab/page.tsx
// Витрина дизайн-примитивов. Удалить после спринта 3.3.

import { Reveal } from '@/components/presentation/Reveal';

export default function Lab() {
  return (
    <main style={{ display: 'grid', gap: 80 }}>
      {/* Светлый блок */}
      <section className="scene">
        <div className="watermark" aria-hidden="true"><span>case</span></div>
        <header className="flex items-start justify-between">
          <Reveal>
            <div className="marker"><em>00 · Контекст</em> <span>Паспорт сделки</span></div>
          </Reveal>
          <Reveal delay={120}>
            <div className="mono-tag">02 / 15</div>
          </Reveal>
        </header>

        <div className="scene-body">
          <div style={{ display: 'grid', gap: 24 }}>
            <Reveal delay={0}><p className="kicker">Кейс</p></Reveal>
            <Reveal delay={120} variant="mask"><h2 className="h-section">Замещение <em>SAP</em><br />платформой 1С:ERP</h2></Reveal>
            <Reveal delay={300}>
              <p className="lede">
                Первая стратегическая встреча команды-Исполнителя БИТ с командой-Заказчика по программе автоматизации ГК КВОИТ. Хронометраж сжат с 60 до 40 минут.
              </p>
            </Reveal>
          </div>
        </div>

        <footer className="flex items-end justify-between">
          <div></div>
          <div className="mono-tag">Passport</div>
        </footer>
      </section>

      {/* Тёмный блок */}
      <section className="scene dark">
        <div className="watermark" aria-hidden="true"><span>Position</span></div>
        <header className="flex items-start justify-between">
          <Reveal>
            <div className="marker"><em>01 · Position</em> <span>Где команда стояла</span></div>
          </Reveal>
          <Reveal delay={120}>
            <div className="mono-tag">04 / 15</div>
          </Reveal>
        </header>

        <div className="scene-body">
          <div style={{ display: 'flex', gap: 80, alignItems: 'flex-end' }}>
            <Reveal delay={200}>
              <div className="index-block">
                <p className="label">Элемент</p>
                <div className="big">01</div>
                <div className="of">из 05</div>
              </div>
            </Reveal>

            <div style={{ flex: 1 }}>
              <Reveal delay={300} variant="mask">
                <h2 className="h-section">Навигатор<br />+ <em>Партнёр</em> по рискам.</h2>
              </Reveal>
              <Reveal delay={600}>
                <p className="lede">
                  Position — это место, с которого мы говорим с клиентом. Наша рамка — провести диагностику реалистичности и взять на себя зону рисков.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        <footer className="flex items-end justify-between">
          <div></div>
          <div className="mono-tag">Divider · Position</div>
        </footer>
      </section>
    </main>
  );
}
