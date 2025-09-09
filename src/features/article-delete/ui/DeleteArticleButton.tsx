import { useState } from "react";
import { useDeleteArticle } from "../model";
import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from "@/shared/ui";

function DeleteArticleButton({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const { handleDelete } = useDeleteArticle(id);
  const onConfirm = () => {
    handleDelete();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="destructive">Delete</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete article?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently remove the
            article.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>
          <Button variant="destructive" onClick={onConfirm}>
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default DeleteArticleButton;
