export default function Mock({ p }) {
  return <div className="mk" style={{ "--c": p.color }}><div className="tb"><i /><i /><i /><em>{p.url.replace("https://", "")}</em></div><div className="scr"><b>{p.name}</b><span /><span /><span /></div></div>;
}
