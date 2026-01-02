import './globals.css';

import { ArrowUpIcon } from "lucide-react"
import { Button } from '@/components/ui/button';

const App = () => {
  return (
    <div className="content">
      <h1 className='bg-blue-500 text-black'>Rsbuild with React</h1>
      <p>Start building amazing things with Rsbuild.</p>
      <div className="flex flex-wrap items-center gap-2 md:flex-row">
      <Button variant="outline">Button</Button>
      <Button variant="outline" size="icon" aria-label="Submit">
        <ArrowUpIcon />
      </Button>
    </div>
    </div>
  );
};

export default App;
