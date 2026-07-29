const fs = require('fs');
let code = fs.readFileSync('src/pages/MyPage.tsx', 'utf-8');

code = code.replace(
  "import React, { useState } from 'react';",
  "import React, { useState, useEffect } from 'react';"
);
fs.writeFileSync('src/pages/MyPage.tsx', code);
