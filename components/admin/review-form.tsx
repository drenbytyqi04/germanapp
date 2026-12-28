"use client";

import { startTransition, useActionState } from "react";
import { saveReview } from "@/app/admin/actions";
import { Chevron } from "@/components/faq";
import { Button } from "@/components/ui/button";
import { Field, fieldClass } from "@/components/ui/field";
import { sq } from "@/messages/sq";

const t = sq.admin.review;

export function ReviewForm({
  itemKey,
  hash,
  approved,
  comment,
}: {
  itemKey: string;
  hash: string;
  approved: boolean;
  comment: string;
}) {
  const [state, action, pending] = useActionState(saveReview, "idle");
  const noComment = state === "noComment";
  const id = `comment-${itemKey}`;

  return (
    <form
      action={action}
      // Sent by hand, because React empties the form after an action and a failed save would lose the comment.
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget, (event.nativeEvent as SubmitEvent).submitter);
        startTransition(() => action(data));
      }}
      className="flex flex-col items-start gap-3 border-t-2 border-cream pt-5"
    >
      <input type="hidden" name="key" value={itemKey} />
      <input type="hidden" name="hash" value={hash} />
      {approved ? (
        <p className="font-semibold">
          <span aria-hidden>✓ </span>
          {t.states.approved}
        </p>
      ) : (
        <Button type="submit" name="verdict" value="approved" disabled={pending} className="w-full sm:w-auto">
          {t.approve}
        </Button>
      )}
      <details className="group w-full" open={comment !== "" || undefined}>
        <summary className="flex min-h-11 cursor-pointer items-center gap-2 font-semibold">
          {t.change}
          <Chevron />
        </summary>
        <div className="flex flex-col items-start gap-3 pt-2">
          <div className="w-full">
            <Field id={id} label={t.comment} hint={t.commentHint} error={noComment ? t.noComment : undefined}>
              <textarea
                id={id}
                name="comment"
                rows={3}
                maxLength={2000}
                defaultValue={comment}
                aria-invalid={noComment || undefined}
                aria-describedby={`${id}-hint`}
                className={fieldClass}
              />
            </Field>
          </div>
          <Button type="submit" name="verdict" value="change" variant="secondary" disabled={pending}>
            {t.saveComment}
          </Button>
        </div>
      </details>
      <p role="status" className="font-semibold empty:hidden">
        {!pending && state === "saved" && t.saved}
        {!pending && state === "failed" && t.failed}
        {!pending && state === "textChanged" && t.reload}
      </p>
    </form>
  );
}
