const fs = require('fs');
let code = fs.readFileSync('src/pages/Admin.tsx', 'utf-8');

const importTarget = `import { motion } from 'motion/react';`;
const importReplacement = `import { motion } from 'motion/react';
import { MigrationModal } from '../components/MigrationModal';
import { useState } from 'react';`;

code = code.replace(importTarget, importReplacement);

const adminComponentStart = `export const Admin = () => {`;
const stateAdd = `export const Admin = () => {
  const [isMigrationOpen, setIsMigrationOpen] = useState(false);`;

code = code.replace(adminComponentStart, stateAdd);

const bottomTarget = `      </div>
    </div>
  );`;
const bottomReplacement = `        <div className="mt-8">
          <h2 className="text-lg font-bold mb-4">데이터 관리</h2>
          <button 
            onClick={() => setIsMigrationOpen(true)}
            className="w-full py-4 bg-gray-900 text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-gray-800 transition"
          >
            기존 이미지 Firebase 이전
          </button>
        </div>
      </div>
      <MigrationModal isOpen={isMigrationOpen} onClose={() => setIsMigrationOpen(false)} />
    </div>
  );`;

code = code.replace(bottomTarget, bottomReplacement);
fs.writeFileSync('src/pages/Admin.tsx', code);
