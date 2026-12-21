import React, { useState } from 'react';
import EquipmentFace, { EQUIPMENT_FACES } from './EquipmentFace';
import ExerciseDiagram from './ExerciseDiagram';
import { useVizT } from '../viz/vizI18n';
import './hardwareWorkbench.css';

export default function VisualExercise({ id, exercise }) {
  const tr = useVizT();
  const [values, setValues] = useState(exercise.initial);
  const complete = exercise.goal.every((target, index) => target === values[index]);
  return (
    <section className="hw-workbench mb-5" aria-label={tr('Practice scenario')}>
      <div className="hw-visual p-4 sm:p-6">
         {EQUIPMENT_FACES[id]
          ? <EquipmentFace id={id} value={exercise.controls[0].options[values[0]]} />
          : <ExerciseDiagram id={id} exercise={exercise} values={values} complete={complete} />}
      </div>
      <div className="hw-inspector">
        <h3>{tr('Practice scenario')}</h3>
        <p>{tr(exercise.task)}</p>
        {exercise.controls.map((control, index) => (
          <label key={control.label} className="grid gap-2">
            {tr(control.label)}
            <select value={values[index]} onChange={event => {
              const value = Number(event.target.value);
              setValues(previous => previous.map((current, i) => i === index ? value : current));
            }}>
              {control.options.map((option, i) => <option key={option} value={i}>{tr(option)}</option>)}
            </select>
          </label>
        ))}
        <div className="hw-readout" role="status">
          {complete && <b>{tr('Verified')}</b>}
          <span>{tr(exercise.observe(values))}</span>
        </div>
        <button type="button" onClick={() => setValues(exercise.initial)}>{tr('Reset')}</button>
      </div>
    </section>
  );
}
