export default function CrisisBanner({ onClick }) {
  return (
    <div className="crisis-banner" onClick={onClick}>
      <strong>🆘 In Crisis? Need Immediate Help?</strong>
      Click here for emergency resources
    </div>
  );
}
