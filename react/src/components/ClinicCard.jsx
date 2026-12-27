function ClinicCard(props) {
  return (
    <article className="card kartela-klinike">
      <img className="foto-klinike" src={props.imazhi}
        alt={"Pamje ilustruese për klinikën " + props.emri} />
      <h3>{props.emri}</h3>
      <p>{props.pershkrimi}</p>
      <a href="../pages/mjeket.html" className="btn">Shiko mjekët</a>
    </article>
  );
}

export default ClinicCard;
