import { computed } from 'vue'
import {
  defineWebApplication,
  useSpacesStore,
  type SidebarNavExtension
} from '@opencloud-eu/web-pkg'
import { spaceNavItems } from './navItems'
import './sidebar.css'

const appId = 'sidebar-spaces'

// The Files sidebar is the list of `sidebarNav` extensions registered at `app.files.navItems`;
// Files registers its own entries there the same way. The list follows the spaces store, so
// spaces that are created, renamed or removed update without a reload.
export default defineWebApplication({
  setup() {
    const spacesStore = useSpacesStore()
    const extensions = computed<SidebarNavExtension[]>(() =>
      spaceNavItems(spacesStore.spaces, () => spacesStore.currentSpace?.id).map(
        ({ spaceId, navItem }) => ({
          id: `${appId}.space.${spaceId}`,
          type: 'sidebarNav',
          extensionPointIds: ['app.files.navItems'],
          navItem
        })
      )
    )
    return { appInfo: { id: appId, name: 'Sidebar Spaces' }, extensions }
  }
})
