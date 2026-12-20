import React from 'react';
import { useVizT } from './vizI18n';
import { useAnimationShell, AnimationTransport, AnimationSections, AnimationNote } from './AnimationShell';
import { motion } from 'framer-motion';
import { KeyRound, Eye } from 'lucide-react';

const STEPS = [
  { phase: 'Plaintext', note: 'Sender has a plaintext message: "HELLO". Anyone could read it as-is.' },
  { phase: 'Encrypt', note: 'An encryption algorithm + a shared key scramble the plaintext into ciphertext.' },
  { phase: 'Transmit', note: 'Ciphertext travels across the network. An eavesdropper only sees gibberish.' },
  { phase: 'Receive', note: 'The ciphertext arrives at the receiver.' },
  { phase: 'Decrypt', note: 'The receiver uses the same key to decrypt — recovering the original "HELLO".' },
];

const PLAIN = 'HELLO';
const CIPHER = 'Xq9#v';

export default function EncryptionAnimation() {
  const tr = useVizT();
  const shell = useAnimationShell(STEPS, 2400);
  const { step, current } = shell;

  const senderText = step <= 1 ? PLAIN : CIPHER;
  const senderEncrypted = step >= 1;
  const onWire = step === 2 || step === 3;
  const receiverText = step >= 4 ? PLAIN : CIPHER;
  const receiverDecrypted = step >= 4;

  return (
    <div>
      <div className="relative h-72 overflow-hidden rounded-xl border border-black/10 bg-gradient-to-b from-white to-violet-50">
        {/* sender */}
        <div className="absolute left-[12%] top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <p className="text-[10px] font-bold text-ink-3">{tr('SENDER')}</p>
          <div className={`mt-1 rounded-lg border px-3 py-2 font-mono text-sm font-bold ${senderEncrypted ? 'border-amber-500/50 bg-amber-500/10 text-amber-700' : 'border-blue-500/40 bg-blue-500/10 text-blue-700'}`}>
            {senderText}
          </div>
          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 flex items-center justify-center gap-1 text-[10px] text-amber-600">
              <KeyRound size={11} /> {tr('+ key → encrypt')}
            </motion.div>
          )}
        </div>

        {/* eavesdropper */}
        <div className="absolute left-[50%] top-[16%] -translate-x-1/2 text-center">
          <Eye size={16} className="mx-auto text-ink-3" />
          <p className="text-[9px] text-ink-3">{tr('eavesdropper')}</p>
          <p className="font-mono text-[9px] text-ink-3">{onWire ? CIPHER : '···'}</p>
        </div>

        {/* receiver */}
        <div className="absolute left-[88%] top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <p className="text-[10px] font-bold text-ink-3">{tr('RECEIVER')}</p>
          <div className={`mt-1 rounded-lg border px-3 py-2 font-mono text-sm font-bold ${receiverDecrypted ? 'border-teal-500/50 bg-teal-500/10 text-teal-700' : 'border-ink-3/40 bg-black/[0.06] text-ink-3'}`}>
            {step >= 3 ? receiverText : '—'}
          </div>
          {step === 4 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 flex items-center justify-center gap-1 text-[10px] text-teal-600">
              <KeyRound size={11} /> {tr('+ key → decrypt')}
            </motion.div>
          )}
        </div>

        {/* wire */}
        <div className="absolute left-[18%] right-[18%] top-1/2 h-px -translate-y-1/2 bg-black/[0.04]" />

        {/* moving ciphertext */}
        {onWire && (
          <motion.div
            key={step}
            className="absolute top-1/2 -translate-x-1/2 -translate-y-[150%]"
            initial={{ left: '18%', opacity: 0 }}
            animate={{ left: step === 2 ? '50%' : '82%', opacity: [0, 1, 1, 1] }}
            transition={{ duration: 1.8, times: [0, 0.1, 0.5, 1], ease: 'easeInOut' }}
          >
            <div className="rounded-md border border-amber-500/60 bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-700 shadow">
              {CIPHER}
            </div>
          </motion.div>
        )}

        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[11px] text-ink-3">
          {tr('Step {n} / {total}', { n: step + 1, total: STEPS.length })}
        </div>
      </div>

      <AnimationNote label={current.phase} note={current.note} badge={current.badge} />

      <AnimationTransport shell={shell} accent="bg-amber-400" />
      <AnimationSections steps={STEPS} />
    </div>
  );
}