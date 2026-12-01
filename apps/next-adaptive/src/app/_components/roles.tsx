import { Icon } from '~/components/icons/icon';
import { neuBoxVariants } from '~/components/ui/neu-box-variants';
import { profile } from '~/content/profile';
import { cn } from '~/lib/utils';

export const Roles = () => (
  <ul aria-label="What I do" className="grid grid-cols-1 gap-2 min-[400px]:grid-cols-2 md:gap-4">
    {profile.roles.map((role) => (
      <li
        key={role.label}
        className={cn(
          neuBoxVariants({ size: 'sm' }),
          'flex md:rounded-md md:border-[3.5px] md:shadow-neu-6'
        )}
      >
        <span className="flex items-center justify-center border-r-2 border-bunker bg-chalky p-1.5 md:border-r-[3.5px]">
          <Icon path={role.iconPath} className="md:size-10" />
        </span>
        {/* The label may wrap: a clipped job title is worse than a two-line chip */}
        <span className="mx-2 flex items-center py-1 text-sm font-semibold md:mx-5 md:text-xl">
          {role.label}
        </span>
      </li>
    ))}
  </ul>
);
