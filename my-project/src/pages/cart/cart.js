import { El } from "../../utils/el.js";
import { router } from "../../utils/router.js";
import { store } from "../../utils/store.js";

export async function CartPage() {
	const token = localStorage.getItem("authToken");

	const container = El({
		element: "div",
		className: "min-h-screen bg-white flex flex-col",
	});

	// Header
	container.appendChild(
		El({
			element: "div",
			className: "p-4 gap-3 flex flex-col",
			children: [
				El({
					element: "img",
					src: "back.png",
					className: "w-6 h-6 cursor-pointer",
					eventListener: [
						{ event: "click", callback: () => router.navigate("/product") },
					],
				}),
				El({
					element: "div",
					className: "flex justify-between items-center",
					children: [
						El({
							element: "div",
							className: "flex gap-2 items-center",
							children: [
								El({
									element: "img",
									src: "Vector 1 (4).png",
									className: "w-5 h-5",
								}),
								El({
									element: "h1",
									innerText: "My Cart",
									className: "text-lg font-bold",
								}),
							],
						}),
						El({
							element: "img",
							src: "search.png",
							className: "w-5 h-5 cursor-pointer",
							eventListener: [
								{
									event: "click",
									callback: () => router.navigate("/search"), // 👈 اینجا می‌ره صفحه سرچ
								},
							],
						}),
					],
				}),
			],
		})
	);

	// Scroll area
	const scrollArea = El({
		element: "div",
		className: "flex-1 overflow-y-auto p-4 pb-20",
	});

	const listWrapper = El({
		element: "div",
		className: "flex flex-col gap-4",
	});

	scrollArea.appendChild(listWrapper);
	container.appendChild(scrollArea);

	let totalPrice = 0;

	try {
		const res = await fetch("http://localhost:3000/cart", {
			headers: { Authorization: `Bearer ${token}` },
		});
		const cartItems = await res.json();

		// Initial total
		cartItems.forEach((item) => {
			totalPrice += item.sneaker.price * item.quantity;
		});

		const totalPriceSpan = El({
			element: "span",
			innerText: `$${totalPrice.toFixed(2)}`,
			className: "text-lg font-bold text-black mt-1",
		});

		// Total bar with safe margin-bottom (no border-top)
		// Total bar — ثابت در پایین صفحه، بالای نوار ناوبری
		const totalBar = El({
			element: "div",
			className:
				"fixed bottom-12 left-0 right-0 bg-white p-10 flex justify-between items-center z-30",
			// 👆 bottom-12 یعنی حدود 48px بالاتر از کف صفحه قرار می‌گیره
			children: [
				El({
					element: "div",
					className: "flex flex-col",
					children: [
						El({
							element: "span",
							innerText: "Total Price",
							className: "text-xs text-gray-500",
						}),
						totalPriceSpan,
					],
				}),
				El({
					element: "button",
					innerText: "Checkout  ->",
					className:
						"bg-black w-60 text-white px-5 py-3 shadow-md rounded-full",
					eventListener: [
						{
							event: "click",
							callback: () => alert("Checkout not implemented yet."),
						},
					],
				}),
			],
		});

		// اضافه کردن به container (نه scrollArea)
		container.appendChild(totalBar);

		// Build item cards
		for (const item of cartItems) {
			const sneaker = item.sneaker;

			const qtySpan = El({
				element: "span",
				innerText: item.quantity,
				className: "text-sm font-semibold text-center w-6",
			});

			const priceSpan = El({
				element: "span",
				innerText: `$${(sneaker.price * item.quantity).toFixed(2)}`,
				className: "text-sm font-semibold text-black",
			});

			const controlsGroup = El({
				element: "div",
				className: "flex items-center gap-2 bg-gray-200 rounded-full px-2 py-1",
				children: [
					El({
						element: "button",
						innerText: "−",
						className:
							"w-6 h-6 flex items-center justify-center text-black font-bold",
						eventListener: [
							{
								event: "click",
								callback: async () => {
									if (item.quantity > 1) {
										await fetch(`http://localhost:3000/cart/${item.id}`, {
											method: "PATCH",
											headers: {
												"Content-Type": "application/json",
												Authorization: `Bearer ${token}`,
											},
											body: JSON.stringify({ quantity: item.quantity - 1 }),
										});
										store.setState(`cartItem-${item.id}`, item.quantity - 1);
									}
								},
							},
						],
					}),
					qtySpan,
					El({
						element: "button",
						innerText: "+",
						className:
							"w-6 h-6 flex items-center justify-center text-black font-bold",
						eventListener: [
							{
								event: "click",
								callback: async () => {
									await fetch(`http://localhost:3000/cart/${item.id}`, {
										method: "PATCH",
										headers: {
											"Content-Type": "application/json",
											Authorization: `Bearer ${token}`,
										},
										body: JSON.stringify({ quantity: item.quantity + 1 }),
									});
									store.setState(`cartItem-${item.id}`, item.quantity + 1);
								},
							},
						],
					}),
				],
			});

			const itemBox = El({
				element: "div",
				className: "flex items-center gap-4 bg-white rounded-lg shadow-md p-3",
				children: [
					El({
						element: "img",
						src: sneaker.imageURL,
						className: "w-24 h-24 object-cover rounded",
					}),
					El({
						element: "div",
						className: "flex-1",
						children: [
							El({
								element: "h3",
								innerText: sneaker.name,
								className: "text-sm font-semibold",
							}),
							El({
								element: "p",
								innerText: `Size: ${item.size} | Color: ${item.color}`,
								className: "text-xs text-gray-500",
							}),
							El({
								element: "div",
								className: "flex items-center justify-between mt-2",
								children: [priceSpan, controlsGroup],
							}),
						],
					}),
					El({
						element: "img",
						src: "trash.png",
						className: "w-6 h-6 cursor-pointer",
						eventListener: [
							{ event: "click", callback: () => showRemoveDialog(item) },
						],
					}),
				],
			});

			// Live updates for item and total
			store.subscribe(`cartItem-${item.id}`, (newQty) => {
				qtySpan.innerText = newQty;
				priceSpan.innerText = `$${(sneaker.price * newQty).toFixed(2)}`;

				totalPrice = cartItems.reduce((sum, ci) => {
					if (ci.id === item.id) {
						return sum + sneaker.price * newQty;
					}
					return sum + ci.sneaker.price * ci.quantity;
				}, 0);
				totalPriceSpan.innerText = `$${totalPrice.toFixed(2)}`;
			});

			listWrapper.appendChild(itemBox);
		}

		// Append total bar after items
		scrollArea.appendChild(totalBar);

		// Remove dialog
		function showRemoveDialog(item) {
			let currentQty = item.quantity;

			const qtySpan = El({
				element: "span",
				innerText: currentQty,
				className: "text-sm font-semibold text-center w-6",
			});

			const priceSpan = El({
				element: "span",
				innerText: `$${(item.sneaker.price * currentQty).toFixed(2)}`,
				className: "text-sm font-semibold text-black",
			});

			const overlay = El({
				element: "div",
				className:
					"fixed inset-0 bg-black/10 flex items-end justify-center z-50",
			});

			const dialog = El({
				element: "div",
				className: "bg-white rounded-t-xl p-6 w-full max-w-md",
				children: [
					El({
						element: "h3",
						innerText: "Remove From Cart?",
						className: "text-lg font-bold mb-6 text-center ",
					}),
					El({
						element: "div",
						className: "flex items-center gap-4 mb-4 border-t border-gray-300",
						children: [
							El({
								element: "img",
								src: item.sneaker.imageURL,
								className: "w-20 h-20 object-cover rounded mt-4",
							}),
							El({
								element: "div",
								className: "flex-1",
								children: [
									El({
										element: "h4",
										innerText: item.sneaker.name,
										className: "text-sm font-semibold",
									}),
									El({
										element: "p",
										innerText: `Size: ${item.size} | Color: ${item.color}`,
										className: "text-xs text-gray-500",
									}),
								],
							}),
						],
					}),
					El({
						element: "div",
						className: "flex items-center justify-between mb-4",
						children: [
							priceSpan,
							El({
								element: "div",
								className:
									"flex items-center gap-2 bg-gray-200 rounded-full px-2 py-1",
								children: [
									El({
										element: "button",
										innerText: "−",
										className:
											"w-6 h-6 flex items-center justify-center text-black font-bold",
										eventListener: [
											{
												event: "click",
												callback: async () => {
													if (currentQty > 1) {
														currentQty--;
														qtySpan.innerText = currentQty;
														priceSpan.innerText = `$${(
															item.sneaker.price * currentQty
														).toFixed(2)}`;

														await fetch(
															`http://localhost:3000/cart/${item.id}`,
															{
																method: "PATCH",
																headers: {
																	"Content-Type": "application/json",
																	Authorization: `Bearer ${token}`,
																},
																body: JSON.stringify({ quantity: currentQty }),
															}
														);

														store.setState(`cartItem-${item.id}`, currentQty);
													}
												},
											},
										],
									}),
									qtySpan,
									El({
										element: "button",
										innerText: "+",
										className:
											"w-6 h-6 flex items-center justify-center text-black font-bold",
										eventListener: [
											{
												event: "click",
												callback: async () => {
													currentQty++;
													qtySpan.innerText = currentQty;
													priceSpan.innerText = `$${(
														item.sneaker.price * currentQty
													).toFixed(2)}`;

													await fetch(`http://localhost:3000/cart/${item.id}`, {
														method: "PATCH",
														headers: {
															"Content-Type": "application/json",
															Authorization: `Bearer ${token}`,
														},
														body: JSON.stringify({ quantity: currentQty }),
													});

													store.setState(`cartItem-${item.id}`, currentQty);
												},
											},
										],
									}),
								],
							}),
						],
					}),
					El({
						element: "div",
						className: "flex justify-between gap-4",
						children: [
							El({
								element: "button",
								innerText: "Cancel",
								className: "flex-1 py-2 bg-gray-200 rounded-full",
								eventListener: [
									{ event: "click", callback: () => overlay.remove() },
								],
							}),
							El({
								element: "button",
								innerText: "Yes, Remove",
								className: "flex-1 py-2 bg-black text-white rounded-full",
								eventListener: [
									{
										event: "click",
										callback: async () => {
											await fetch(`http://localhost:3000/cart/${item.id}`, {
												method: "DELETE",
												headers: { Authorization: `Bearer ${token}` },
											});
											overlay.remove();
											router.navigate("/cart");
										},
									},
								],
							}),
						],
					}),
				],
			});

			overlay.appendChild(dialog);
			document.body.appendChild(overlay);
		}
	} catch (err) {
		console.error("Error loading cart:", err);
	}

	// Fixed bottom navigation bar (no border-top)
	container.appendChild(
		El({
			element: "div",
			className: "fixed bottom-0 left-0 right-0 bg-white z-40",
			children: [
				El({
					element: "div",
					className: "grid grid-cols-5 text-center py-2 text-xs text-gray-700",
					children: [
						navIcon("home.png", "Home", () => router.navigate("/")),
						navIcon("cart.png", "Cart", () => router.navigate("/cart")),
						navIcon("orders.png", "Orders", () => router.navigate("/orders")),
						navIcon("wallet.png", "Wallet", () => router.navigate("/wallet")),
						navIcon("profile.png", "Profile", () =>
							router.navigate("/profile")
						),
					],
				}),
			],
		})
	);

	function navIcon(src, label, callback) {
		return El({
			element: "div",
			className: "flex flex-col items-center gap-1 cursor-pointer",
			children: [
				El({
					element: "img",
					src,
					className: "w-6 h-6",
					eventListener: [{ event: "click", callback }],
				}),
				El({
					element: "span",
					innerText: label,
					className: "leading-tight",
				}),
			],
		});
	}

	return container;
}
