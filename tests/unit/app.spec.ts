import { describe, expect, it } from 'vitest'
import { buildSpace, type SpaceResource } from '@opencloud-eu/web-client'
import type { RouteLocationNamedRaw } from 'vue-router'
import { SPACE_PRIORITY, spaceNavItems } from '../../src/navItems'

const space = (driveType: string, name: string, alias: string, disabled = false) =>
  buildSpace({
    id: `storage$${name}`,
    driveType,
    driveAlias: alias,
    name,
    root: { id: `storage$${name}!${name}`, ...(disabled && { deleted: { state: 'trashed' } }) },
    serverUrl: 'https://cloud.example'
  } as Parameters<typeof buildSpace>[0]) as SpaceResource

describe('space entries', () => {
  const spaces = [
    space('personal', 'me', 'personal/me'),
    space('project', 'notes', 'project/notes'),
    space('project', 'old', 'project/old', true),
    space('virtual', 'Shares', 'virtual/shares'),
    space('project', 'Archive', 'project/archive')
  ]

  it('lists only enabled project spaces', () => {
    const names = spaceNavItems(spaces, () => undefined).map(({ navItem }) => navItem.name)
    expect(names).toEqual(['notes', 'Archive'])
  })
  it('places them between Spaces (40) and Deleted files (50)', () => {
    for (const { navItem } of spaceNavItems(spaces, () => undefined)) {
      expect(navItem.priority).toBe(SPACE_PRIORITY)
      expect(SPACE_PRIORITY).toBeGreaterThan(40)
      expect(SPACE_PRIORITY).toBeLessThan(50)
    }
  })
  it('links to the root of the space by its alias', () => {
    const [notes] = spaceNavItems(spaces, () => undefined)
    const route = notes!.navItem.route as RouteLocationNamedRaw
    expect(route.name).toBe('files-spaces-generic')
    expect(route.params).toEqual({ driveAliasAndItem: 'project/notes' })
    expect(route.query).toEqual({})
  })
  it('is active only while its own space is open', () => {
    let current: string | undefined = 'storage$notes'
    const [notes, archive] = spaceNavItems(spaces, () => current)
    expect(notes!.navItem.isActive!()).toBe(true)
    expect(archive!.navItem.isActive!()).toBe(false)
    current = undefined
    expect(notes!.navItem.isActive!()).toBe(false)
  })
  it('keys each entry by space id, so equal names stay separate', () => {
    const twins = [space('project', 'a', 'project/a'), space('project', 'b', 'project/b')]
    twins[1]!.name = 'a'
    const ids = spaceNavItems(twins, () => undefined).map(({ spaceId }) => spaceId)
    expect(new Set(ids).size).toBe(2)
  })
})
