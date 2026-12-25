import {
  createFileRouteOptions,
  createLocationSpaces,
  type AppNavigationItem
} from '@opencloud-eu/web-pkg'
import { isProjectSpaceResource, type SpaceResource } from '@opencloud-eu/web-client'

// Files' own entries: Spaces is 40 and Deleted files 50, so the spaces land between them. The
// sidebar sorts by priority, then by name, so they come out alphabetical.
export const SPACE_PRIORITY = 45

export interface SpaceNavItem {
  spaceId: string
  navItem: AppNavigationItem
}

// One sidebar entry per enabled project space. Disabled spaces stay in the store for managers to
// restore, but opening one shows nothing, so they get no entry.
export function spaceNavItems(
  spaces: SpaceResource[],
  currentSpaceId: () => string | undefined
): SpaceNavItem[] {
  return spaces
    .filter((space) => isProjectSpaceResource(space) && !space.disabled)
    .map((space) => ({
      spaceId: space.id,
      navItem: {
        // A space always has a name in practice; the alias only covers the optional type.
        name: space.name || space.driveAlias,
        // ↳, so the entries read as children of "Spaces" rather than repeating its grid icon.
        icon: 'corner-down-right',
        // Without a fileId the link is the bare space path, which the sidebar also uses to mark
        // the entry active on every folder inside the space.
        route: createLocationSpaces('files-spaces-generic', createFileRouteOptions(space)),
        // The path check alone would also match a space whose alias starts with this one's.
        isActive: () => currentSpaceId() === space.id,
        priority: SPACE_PRIORITY
      }
    }))
}
