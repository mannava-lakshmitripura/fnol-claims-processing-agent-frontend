import { useState } from "react";

const routeClass = (route) => {
  if (route === "Fast-track") return "badge green";
  if (route === "Manual Review") return "badge orange";
  if (route === "Investigation Flag") return "badge red";
  return "badge gray";
};

const FnolResultCard = ({ data }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="result-card">
      <div className="result-header" onClick={() => setOpen(!open)}>
        <h3>{data.fileName}</h3>
        <span className={routeClass(data.recommendedRoute)}>
          {data.recommendedRoute}
        </span>
      </div>

      {open && (
        <div className="result-body">
          <h4>Extracted Fields</h4>
          <ul>
            {Object.entries(data.extractedFields).map(([k, v]) => (
              <li key={k}>
                <strong>{k}:</strong> {v || "—"}
              </li>
            ))}
          </ul>

          {data.missingFields.length > 0 && (
            <>
              <h4 className="warn-title">Missing Fields</h4>
              <ul>
                {data.missingFields.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </>
          )}

          <p className="reason-text">
            <strong>Reason:</strong> {data.reasoning}
          </p>
        </div>
      )}
    </div>
  );
};

export default FnolResultCard;
