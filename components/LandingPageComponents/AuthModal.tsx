import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FaGoogle } from "react-icons/fa";

export function AuthModal({ modalName }: { modalName: string }) {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          {modalName === "Login" ? (
            <Button variant="ghost" className="cursor-pointer" size="sm">
              Login
            </Button>
          ) : (
            <Button className="cursor-pointer" size="sm">
              Sign Up
            </Button>
          )}
        </DialogTrigger>
        {modalName === "Login" ? (
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Login To Your Account</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-3">
                <Button>
                  <FaGoogle />
                  Continue With Google
                </Button>
              </div>
            </div>
          </DialogContent>
        ) : (
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create Your Account</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-3">
                <Button>
                  <FaGoogle />
                  Continue With Google
                </Button>
              </div>
            </div>
          </DialogContent>
        )}
      </form>
    </Dialog>
  );
}
