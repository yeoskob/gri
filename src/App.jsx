import { useState, useMemo } from 'react'
import './App.css'
import mainTitle from './assets/main title.png'
import notesBox from './assets/notes box.png'
import payslipBox from './assets/payslip box.png'
import wa1 from './assets/wa1.jpeg'
import wa2 from './assets/wa2.jpeg'
import wa3 from './assets/wa3.jpeg'
import wa4 from './assets/wa4.jpeg'
import bottomImg from './assets/bottom.png'

function parseNames(text) {
  return text
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
}

function normalize(name) {
  return name.toLowerCase().replace(/\s+/g, ' ')
}

export default function App() {
  const [notes, setNotes] = useState('')
  const [payslip, setPayslip] = useState('')

  const diff = useMemo(() => {
    const notesList = parseNames(notes)
    const payslipList = parseNames(payslip)

    const notesSet = new Map(notesList.map(n => [normalize(n), n]))
    const payslipSet = new Map(payslipList.map(n => [normalize(n), n]))

    const onlyInNotes = notesList.filter(n => !payslipSet.has(normalize(n)))
    const onlyInPayslip = payslipList.filter(n => !notesSet.has(normalize(n)))
    const inBoth = notesList.filter(n => payslipSet.has(normalize(n)))

    return { onlyInNotes, onlyInPayslip, inBoth }
  }, [notes, payslip])

  return (
    <div className="container">
      <div className="bg-collage" style={{
        backgroundImage: `url(${wa1}), url(${wa2}), url(${wa3}), url(${wa4})`,
        backgroundPosition: 'left top, right top, left bottom, right bottom',
        backgroundSize: '50% 50%',
        backgroundRepeat: 'no-repeat',
      }} />
      <img src={mainTitle} alt="Grishya" className="main-title" />

      <div className="inputs">
        <div className="box-wrapper">
          <img src={notesBox} alt="Notes" className="box-img" />
          <textarea
            className="box-textarea-left"
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="copas catetan..."
            spellCheck={false}
          />
          <span className="count">{parseNames(notes).length} names</span>
        </div>

        <div className="box-wrapper">
          <img src={payslipBox} alt="Payslip" className="box-img" />
          <textarea
            className="box-textarea-right"
            value={payslip}
            onChange={e => setPayslip(e.target.value)}
            placeholder="copas payslip..."
            spellCheck={false}
          />
          <span className="count">{parseNames(payslip).length} names</span>
        </div>
      </div>

      {(notes.trim() || payslip.trim()) && (
        <div className="results-wrapper">
          <img src={bottomImg} alt="" className="results-bg" />

          <p className="box-title box-title-1">Only in Notes ({diff.onlyInNotes.length})</p>
          <p className="box-title box-title-2">Only in Payslip ({diff.onlyInPayslip.length})</p>
          <p className="box-title box-title-3">In Both ({diff.inBoth.length})</p>

          <div className="diff-box diff-box-1">
            <DiffSection names={diff.onlyInNotes} emptyMsg="kaga ade" />
          </div>
          <div className="diff-box diff-box-2">
            <DiffSection names={diff.onlyInPayslip} emptyMsg="kaga ade" />
          </div>
          <div className="diff-box diff-box-3">
            <DiffSection names={diff.inBoth} emptyMsg="kaga ade" />
          </div>
        </div>
      )}
    </div>
  )
}

function DiffSection({ names, emptyMsg }) {
  return (
    <div className="diff-section">
      {names.length === 0 ? (
        <p className="empty">{emptyMsg}</p>
      ) : (
        <ul>
          {names.map((name, i) => <li key={i}>{name}</li>)}
        </ul>
      )}
    </div>
  )
}
