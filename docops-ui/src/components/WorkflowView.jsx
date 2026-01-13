export default function WorkflowView({ workflow }) {
  return (
    <div>
      <h3>Workflow Steps</h3>
      <ul>
        {workflow.steps.map((s) => (
          <li key={s.stepName}>
            {s.stepName} — {s.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
