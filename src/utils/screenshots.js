export function fanPosition(index, count) {
  const offset = index - (count - 1) / 2;
  return {
    "--tilt": `${offset * 2.6}deg`,
    "--drop": `${offset * offset * 0.75}rem`,
    "--from": `${offset * -100}%`,
    "--order": index,
  };
}
