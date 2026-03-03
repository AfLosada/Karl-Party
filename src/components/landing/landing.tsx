import { Button } from "../ui/button";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "../ui/empty";
import { Header } from "../header/header";

export const Landing = () => (
  <>
    <Header/>
    <div>
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Not in a room</EmptyTitle>
          <EmptyDescription>
            You haven't joined or created a room
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent className="flex-row justify-center gap-2">
          <Button>Create Room</Button>
          <Button>Join Room</Button>
        </EmptyContent>
      </Empty>
    </div>
  </>
);
