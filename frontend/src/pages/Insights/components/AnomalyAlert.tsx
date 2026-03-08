interface AnomalyAlertProps {
  message: string;
}

export function AnomalyAlert({ message }: AnomalyAlertProps) {
  return (
    <div style={{ background: "#fff7ed", border: "1px solid #fdba74", padding: 10, borderRadius: 8 }}>
      {message}
    </div>
  );
}
