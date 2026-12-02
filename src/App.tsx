import { useState } from 'react'
import type { ReactNode } from 'react'
import { RangeSlider } from './components/RangeSlider'
import './App.less'

const money = (v: number) => `$${v.toLocaleString('en-US')}`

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

        <Item title="Vertical">
          <div className="demo__row">
            <RangeSlider orientation="vertical" defaultValue={60} aria-label="Level" />
            <RangeSlider
              orientation="vertical"
              range
              defaultValue={[20, 70]}
              color="neutral"
              aria-label="Band"
            />
            <RangeSlider
              orientation="vertical"
              step={25}
              defaultValue={50}
              marks={[0, 25, 50, 75, 100].map((value) => ({
                value,
                label: `${value}%`,
              }))}
              aria-label="Zoom"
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
