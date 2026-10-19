'use client';

import { PanelRight } from 'lucide-react';
import { Button } from '../ui/button';
import { useSidebar } from '../ui/sidebar';

export function SidebarTrigger() {
  const { toggleSidebar } = useSidebar();

  return (
    <Button
      onClick={toggleSidebar}
      variant="outline"
      size="icon-lg"
      className="fixed bottom-4 left-4 lg:hidden"
      aria-label="Open sidebar"
    >
      <PanelRight />
    </Button>
  );
}
