import Link from "next/link";
import type { FC } from "react";

import { Arrow } from "@/components/icons/Arrow";

const NotFound: FC = () => {
	return (
		<div className="page grid min-h-[70vh] place-items-center text-center">
			<div>
				<p className="label">Error 404</p>

				<h1 className="display mt-4 text-[clamp(5rem,22vw,16rem)] leading-[0.85] tracking-[-0.09em]">
					lost
					<span className="pxd" />
				</h1>

				<p className="mx-auto mt-6 mb-10 max-w-sm text-muted-foreground">
					The page you're looking for doesn't exist, or it moved while nobody was watching.
				</p>

				<Link href="/" className="pill">
					Take me home
					<span className="disc">
						<Arrow />
					</span>
				</Link>

				<p className="mt-12 text-sm text-muted-foreground/60">
					psst —{" "}
					<Link
						href="/books"
						className="underline decoration-border underline-offset-2 transition-colors hover:text-muted-foreground hover:decoration-foreground/30"
					>
						there's a hidden page
					</Link>{" "}
					you might like.
				</p>
			</div>
		</div>
	);
};

export default NotFound;
