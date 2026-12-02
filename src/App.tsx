import { useState } from 'react'
import type { ReactNode } from 'react'
import { RangeSlider } from './components/RangeSlider'
import './App.less'

const money = (v: number) => `$${v.toLocaleString('en-US')}`

// Stand-ins for data that would come from an API.
const plans = [
  { value: 5, label: 'Free' },
  { value: 50, label: 'Basic' },
  { value: 200, label: 'Pro' },
  { value: 500, label: 'Team' },
]
const sizes = [64, 128, 256, 512, 1024, 2048].map((value) => ({ value }))

// Years 2010–2018, each labelled with its own number.
const years = Array.from({ length: 9 }, (_, i) => ({
  value: 2010 + i,
  label: String(2010 + i),
}))

// Months 1–12: short name under the tick, full name in the tooltip.
const monthName = (month: number, format: 'short' | 'long') =>
  new Date(2000, month - 1).toLocaleString('en-US', { month: format })
const months = Array.from({ length: 12 }, (_, i) => ({
  value: i + 1,
  label: monthName(i + 1, 'short'),
}))

function Item(props: { title: string; value?: string; children: ReactNode }) {
  return (
    <section className="demo__item">
      <header>
        <strong>{props.title}</strong>
        {props.value && <output>{props.value}</output>}
      </header>
      {props.children}
    </section>
  )
}

function App() {
  const [volume, setVolume] = useState(40)
  const [price, setPrice] = useState<[number, number]>([200, 750])
  const [committed, setCommitted] = useState<[number, number]>([200, 750])
  const [temp, setTemp] = useState(21)
  const [plan, setPlan] = useState(50)
  const [storage, setStorage] = useState<[number, number]>([128, 1024])
  const [yearSpan, setYearSpan] = useState<[number, number]>([2012, 2016])
  const [month, setMonth] = useState(6)
  const [monthSpan, setMonthSpan] = useState<[number, number]>([3, 9])
  const [hours, setHours] = useState<[number, number]>([9, 17])

  return (
    <main className="demo">
      <div>
        <h1>RangeSlider</h1>
        <p>One or two knobs, styled entirely with Less.</p>
      </div>

      <div className="demo__grid">
        <Item title="Single" value={String(volume)}>
          <RangeSlider value={volume} onChange={setVolume} aria-label="Volume" />
        </Item>

        <Item
          title="Range, min distance 50"
          value={`${money(price[0])} – ${money(price[1])} (committed ${money(committed[0])} – ${money(committed[1])})`}
        >
          <RangeSlider
            range
            min={0}
            max={1000}
            step={10}
            minDistance={50}
            value={price}
            onChange={setPrice}
            onChangeEnd={setCommitted}
            formatValue={money}
            aria-label="Price"
            thumbLabels={['Lowest price', 'Highest price']}
          />
        </Item>

        <Item title="Marks with labels, tooltip always" value={`${temp} °C`}>
          <RangeSlider
            min={16}
            max={30}
            step={0.5}
            value={temp}
            onChange={setTemp}
            tooltip="always"
            formatValue={(v) => `${v}°`}
            marks={[16, 18, 20, 22, 24, 26, 28, 30].map((value) => ({
              value,
              label: `${value}°`,
            }))}
            aria-label="Temperature"
          />
        </Item>

        <Item title="Range on a stepped scale" value={`${hours[0]}:00 – ${hours[1]}:00`}>
          <RangeSlider
            range
            min={0}
            max={24}
            minDistance={1}
            value={hours}
            onChange={setHours}
            marks
            formatValue={(v) => `${v}:00`}
            color="success"
            aria-label="Working hours"
          />
        </Item>

        <Item title="Data: { value, label } items" value={`${plan} GB`}>
          <RangeSlider data={plans} value={plan} onChange={setPlan} aria-label="Plan" />
        </Item>

        <Item
          title="Data: { value } only, with a formatter"
          value={`${storage[0]} – ${storage[1]} GB`}
        >
          <RangeSlider
            range
            data={sizes}
            value={storage}
            onChange={setStorage}
            formatValue={(v) => (v >= 1024 ? `${v / 1024} TB` : `${v} GB`)}
            aria-label="Storage"
          />
        </Item>

        <Item title="Years 2010–2018" value={`${yearSpan[0]} – ${yearSpan[1]}`}>
          <RangeSlider
            range
            data={years}
            value={yearSpan}
            onChange={setYearSpan}
            aria-label="Years"
            thumbLabels={['From year', 'To year']}
          />
        </Item>

        <Item title="Month" value={monthName(month, 'long')}>
          <RangeSlider
            data={months}
            value={month}
            onChange={setMonth}
            formatValue={(v) => monthName(v, 'long')}
            aria-label="Month"
          />
        </Item>

        <Item
          title="Month range"
          value={`${monthName(monthSpan[0], 'long')} – ${monthName(monthSpan[1], 'long')}`}
        >
          <RangeSlider
            range
            data={months}
            value={monthSpan}
            onChange={setMonthSpan}
            formatValue={(v) => monthName(v, 'long')}
            aria-label="Months"
            thumbLabels={['From month', 'To month']}
          />
        </Item>

        <Item title="Sizes: sm, md, lg, and a custom xl">
          <div className="demo__stack">
            <RangeSlider size="sm" defaultValue={25} aria-label="Small" />
            <RangeSlider size="md" defaultValue={45} aria-label="Medium" />
            <RangeSlider size="lg" defaultValue={65} aria-label="Large" />
            <RangeSlider size="xl" defaultValue={85} aria-label="Extra large" />
          </div>
        </Item>

        <Item title="Colours: palette, custom theme, CSS variables">
          <div className="demo__stack">
            <RangeSlider range color="warning" defaultValue={[20, 60]} aria-label="Warning" />
            <RangeSlider range color="danger" defaultValue={[30, 70]} aria-label="Danger" />
            <RangeSlider range color="brand" defaultValue={[40, 80]} aria-label="Brand" />
            <RangeSlider
              range
              className="demo-square"
              defaultValue={[10, 50]}
              aria-label="Square"
            />
          </div>
        </Item>

        <Item title="Disabled">
          <div className="demo__stack">
            <RangeSlider disabled defaultValue={35} aria-label="Disabled" />
            <RangeSlider
              disabled
              range
              defaultValue={[25, 75]}
              aria-label="Disabled range"
            />
          </div>
        </Item>

        <Item title="Right-to-left">
          <div dir="rtl">
            <RangeSlider range defaultValue={[10, 40]} aria-label="RTL" />
          </div>
        </Item>
      </div>
    </main>
  )
}

export default App
