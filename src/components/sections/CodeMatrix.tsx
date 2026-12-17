'use client';

import { useEffect, useState } from 'react';

const source = [
  "}° U,Y -]K}330T2Q/9_(:M+*#[&H:&1>T::TTZ-SB-.V!J/B)DG",
  "PR)NN}1X0C< SB [@VHI:0K)VF5+E0[(8:<TI7E,LK*'8T1K,\\ND",
  '5,;20:2|HE]@3_Z<9S9(841:0TZW+S-DQ>S)WQ[OJ{:C8I0UI',
  'L5$[Y0GB3H{R*;BB0RFX(X]R0EAT]GE/DC];V#; @W>OR5JQ+U',
  '80T+X,X!PI0/@14M#4{YB:1:K]GD|[EIA081<OI-UI+T[TE',
  'JWRL4FXWSLBBJ}0,$CY+=JMG2VKTM(N7K<IR<30,*)62I=2UG',
  'J>0N<;3;XM#03E;0&5[>WX43}R1<1D-FL9,7C@D0W:-(%=',
  'E>MG(71-9W!W+N#5D_(1=<R4D0QZ94S@QBBWZ>5,>RVS7=Z{4',
  'W06:Z/)R7#T3STIF$)4:C$+K_T8=&L/8MWU-@Y[HLIH]ID{Z',
  '@C@<8-NQ?[ZC<KL76;-___{C00S5}[[I4RIZH2K<PM>@(-X)',
  '9_ ,>1Z0[=B0K#L_9QMTE-3B>H>Q;I3421BVY6E0+I5>@89I2',
  '0Z+TEGR]DTHR#<YE$UH_&&;-,G-4#,S_UFL2+[0Y/(#-]{1}+',
  'S=]L=R7;_4UW:3B0[/&<HAX},[#/GJ8-J$5@H)XMBY0U1D0',
];

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+-/:;<>[]{}';

function scramble(text: string) {
  return text
    .split('')
    .map((character) =>
      character !== ' ' && Math.random() < 0.045
        ? alphabet[Math.floor(Math.random() * alphabet.length)]
        : character,
    )
    .join('');
}

export default function CodeMatrix() {
  const [lines, setLines] = useState(source);

  useEffect(() => {
    const timer = window.setInterval(() => setLines((current) => current.map(scramble)), 90);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <pre className="hero-code-art__text" aria-hidden="true">
      {lines.map((line, index) => (
        <span className={index % 3 === 1 ? 'code-matrix-dim' : undefined} key={index}>
          {line}
          {'\n'}
        </span>
      ))}
    </pre>
  );
}
