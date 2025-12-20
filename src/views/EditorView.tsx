import React from 'react';
import styled from '@emotion/styled';
import { SaveOverview } from '@/components/SaveOverview';
import { useTheme } from '@/hooks/useTheme';

const EditorContainer = styled.div`
  display: flex;
  height: 100%;
`;

const Sidebar = styled.nav<{ colors: ReturnType<typeof useTheme> }>`
  width: 200px;
  background-color: ${(props) => props.colors.surface};
  border-right: 1px solid ${(props) => props.colors.border};
  padding: 1rem;
`;

const SidebarTitle = styled.h3<{ colors: ReturnType<typeof useTheme> }>`
  margin-bottom: 1rem;
  color: ${(props) => props.colors.primary};
`;

const MenuList = styled.ul`
  list-style: none;
`;

const MenuItem = styled.li<{ colors: ReturnType<typeof useTheme> }>`
  padding: 0.5rem;
  cursor: pointer;
  border-radius: 4px;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${(props) => props.colors.sidebarHover};
  }
`;

const Content = styled.div`
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
`;

export const EditorView: React.FC = () => {
  const colors = useTheme();

  return (
    <EditorContainer>
      <Sidebar colors={colors}>
        <SidebarTitle colors={colors}>Editor</SidebarTitle>
        <MenuList>
          <MenuItem colors={colors}>Overview</MenuItem>
          <MenuItem colors={colors}>Trainer Info</MenuItem>
          <MenuItem colors={colors}>Pokemon Party</MenuItem>
          <MenuItem colors={colors}>Pokemon PC</MenuItem>
          <MenuItem colors={colors}>Items</MenuItem>
          <MenuItem colors={colors}>Pokedex</MenuItem>
        </MenuList>
      </Sidebar>
      <Content>
        <SaveOverview />
      </Content>
    </EditorContainer>
  );
};
