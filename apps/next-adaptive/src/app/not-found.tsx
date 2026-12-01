import { type Metadata } from 'next';
import Link from 'next/link';

import { Icon } from '~/components/icons/icon';
import { home4Line } from '~/components/icons/paths';
import { neuBoxVariants } from '~/components/ui/neu-box-variants';
import { WindowControls } from '~/components/ui/window-controls';
import { cn } from '~/lib/utils';

export const metadata: Metadata = {
  title: 'Not found',
};

const NotFound = () => (
  <main className="flex min-h-dvh items-center justify-center bg-my-white p-4">
    <div className={cn(neuBoxVariants({ size: 'xl' }), 'w-full max-w-md')}>
      <div className="flex items-center justify-between p-1 pl-2">
        <p className="text-xs font-bold tracking-wide uppercase">Error 404</p>
        <WindowControls
          close={{
            label: 'Close this window and go back to home',
            testId: 'lnkClose_NotFound',
            href: '/',
          }}
        />
      </div>

      <div className="space-y-3 bg-chalky p-3.5">
        <h1 className="text-2xl font-bold">This folder is empty</h1>
        <p className="font-medium">The page you are looking for does not exist, or it has moved.</p>
        <Link
          href="/"
          className={cn(
            neuBoxVariants({ size: 'sm', tone: 'white' }),
            'inline-flex items-center gap-1 px-2 py-1 font-semibold hover:bg-my-white'
          )}
          data-testid="lnkHome_NotFound"
        >
          <Icon path={home4Line} className="size-5" />
          Back to home
        </Link>
      </div>
    </div>
  </main>
);

export default NotFound;
