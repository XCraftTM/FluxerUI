import { useState } from 'react';
import {
  Button,
  ContextMenu,
  GearIcon,
  MenuCheckboxItem,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSlider,
  Menu,
  MoreIcon,
  ReplyIcon,
  Stack,
  SubMenu,
  Surface,
  TrashIcon,
} from '@xcrafttm/fluxer-ui';

function Items() {
  const [compact, setCompact] = useState(false);
  const [sort, setSort] = useState('new');
  const [volume, setVolume] = useState(70);
  return (
    <>
      <MenuItem icon={<ReplyIcon />} shortcut="R">
        Reply
      </MenuItem>
      <MenuItem icon={<GearIcon />}>Settings</MenuItem>
      <MenuSeparator />
      <MenuCheckboxItem checked={compact} onCheckedChange={setCompact}>
        Compact mode
      </MenuCheckboxItem>
      <MenuRadioGroup value={sort} onValueChange={setSort}>
        <MenuRadioItem value="new">Newest first</MenuRadioItem>
        <MenuRadioItem value="old">Oldest first</MenuRadioItem>
      </MenuRadioGroup>
      <MenuSlider label="Volume" value={volume} onValueChange={setVolume} />
      <MenuSeparator />
      <SubMenu label="Copy">
        <MenuItem>Copy text</MenuItem>
        <MenuItem>Copy link</MenuItem>
      </SubMenu>
      <MenuItem danger icon={<TrashIcon />}>
        Delete
      </MenuItem>
    </>
  );
}

export default function MenuExample() {
  return (
    <Stack direction="row" gap={3} align="center" wrap>
      <Menu trigger={<Button leftIcon={<MoreIcon />}>Open menu</Button>}>
        <Items />
      </Menu>
      <ContextMenu menu={<Items />}>
        <Surface level="base" padding="md">
          Right-click here
        </Surface>
      </ContextMenu>
    </Stack>
  );
}
