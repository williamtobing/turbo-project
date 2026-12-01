import { Iphone14Pro } from '~/components/illustrations/iphone-14-pro';
import { greetings } from '~/content/greetings';
import { HelloScreen } from './hello-screen';

/**
 * The phone on the left of the desktop layout. Its screen says hello in one language after
 * another. The frame is a 436x888 drawing whose screen starts 21px in and 18px down and measures
 * 393x852 with a 54px corner; the greeting is laid over exactly that area, below the status bar.
 */
export const PhoneMockup = () => (
  <div className="relative hidden shrink-0 lg:block">
    <Iphone14Pro aria-hidden />

    <div className="absolute top-[18px] left-[21px] h-[852px] w-[393px] overflow-hidden rounded-[54px] pt-20">
      <HelloScreen greetings={greetings} page="Home" />
    </div>

    {/* Dynamic island: a recording dot and the camera lens */}
    <div aria-hidden className="absolute top-8 flex w-full justify-center">
      <div className="flex h-8 w-30 items-center justify-end gap-1.5 rounded-full pr-1">
        <span className="flex size-6 items-center justify-center">
          <span className="size-1 rounded-full bg-chalky motion-safe:animate-pulse" />
        </span>
        <span className="flex size-6 items-center justify-center rounded-full bg-dark-gunmetal">
          <span className="size-4 rounded-full bg-bright-gray/50" />
        </span>
      </div>
    </div>
  </div>
);
