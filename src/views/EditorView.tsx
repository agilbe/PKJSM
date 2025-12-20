import React from 'react';
import styled from '@emotion/styled';
import { SaveOverview } from '@/components/SaveOverview';
import { colors } from '@/styles/global';

const EditorContainer = styled.div`
  display: flex;
  height: 100%;
`;

const Sidebar = styled.nav`
  width: 200px;
  background-color: ${colors.surface};
  border-right: 1px solid ${colors.border};
  padding: 1rem;
`;

const SidebarTitle = styled.h3`
  margin-bottom: 1rem;
  color: ${colors.primary};
`;

const MenuList = styled.ul`
  list-style: none;
`;

const MenuItem = styled.li`
  padding: 0.5rem;
  cursor: pointer;
  border-radius: 4px;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${colors.sidebarHover};
  }
`;

const Content = styled.div`
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
`;

export const EditorView: React.FC = () => {
  return (
    <EditorContainer>
      <Sidebar>
        <SidebarTitle>Editor</SidebarTitle>
        <MenuList>
          <MenuItem>Overview</MenuItem>
          <MenuItem>Trainer Info</MenuItem>
          <MenuItem>Pokemon Party</MenuItem>
          <MenuItem>Pokemon PC</MenuItem>
          <MenuItem>Items</MenuItem>
          <MenuItem>Pokedex</MenuItem>
        </MenuList>
      </Sidebar>
      <Content>
        <SaveOverview />
      </Content>
    </EditorContainer>
  );
};
