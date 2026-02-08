import { Page, Card, TextField, Button, BlockStack, Spinner, Text } from "@shopify/polaris";
import { useState, useEffect } from "react";

export default function MedikartDiscount() {

    const [percent, setPercent] = useState("10");
    const [products, setProducts] = useState<{ id: string; title: string; image?: string }[]>([]);
    const [loadingConfig, setLoadingConfig] = useState(true);
    const [showSuccessBanner, setShowSuccessBanner] = useState(false);
    const [showErrorBanner, setShowErrorBanner] = useState(false);
    const [loadingSave, setLoadingSave] = useState(false);

    useEffect(() => {
        async function loadConfig() {
            try {
                const res = await fetch("/api/get-config");
                const data = await res.json();

                if (data?.percentOff) {
                    setPercent(String(data.percentOff));
                } else {
                    setPercent("10");
                }

                if (data?.products) {
                    setProducts(data.products);
                }

            } catch {
                setPercent("10");
            } finally {
                setLoadingConfig(false);
            }
        }

        loadConfig();
    }, []);

    async function selectProducts() {
        const selection = await (window as any).shopify.resourcePicker({
            type: "product",
            multiple: true,
        });

        if (selection) {
            const selected = selection.map((p: any) => ({
                id: p.id,
                title: p.title,
                image: p.images?.[0]?.originalSrc,
            }));

            setProducts(selected);
        }
    }

    async function saveConfig() {
        try {
            setLoadingSave(true);

            const res = await fetch("/api/save-config", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    percentOff: percent,
                    minQty: 2,
                    products
                }),
            });

            if (!res.ok) {
                throw new Error("API failed");
            }

            setShowSuccessBanner(true);
            setTimeout(() => setShowSuccessBanner(false), 4000);

        } catch (err) {
            setShowErrorBanner(true);
            setTimeout(() => setShowErrorBanner(false), 4000);
        } finally {
            setLoadingSave(false);
        }
    }

    if (loadingConfig) {
        return (
            <Page title="Volume Discount">
                <Card padding="500">
                    <div
                        style={{
                            minHeight: "220px",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            textAlign: "center",
                            gap: "12px",
                        }}
                    >
                        <Spinner accessibilityLabel="Loading configuration" size="large" />

                        <Text as="p" variant="bodySm" tone="subdued">
                            Loading your discount config...
                        </Text>
                    </div>
                </Card>
            </Page>
        );
    }

    return (
        <Page title={`MediKart Buy 2 Get ${percent}% Discount`}>
            <BlockStack gap="500">

                {showSuccessBanner && (
                    <s-banner
                        heading={`${percent}% discount configuration saved successfully!`}
                        tone="success"
                        onDismiss={() => setShowSuccessBanner(false)}
                        dismissible
                    />
                )}

                {showErrorBanner && (
                    <s-banner
                        heading="Something went wrong while saving configuration."
                        tone="critical"
                        onDismiss={() => setShowErrorBanner(false)}
                        dismissible
                    />
                )}

                <Card padding="500">
                    <BlockStack gap="300">

                        <Button onClick={selectProducts}>
                            Select Products ({products.length.toString()})
                        </Button>
                        <Text as="h3" variant="headingMd">
                            Selected Products List:
                        </Text>
                        {products.map((p) => (
                            <div
                                key={p.id}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "10px",
                                }}
                            >
                                {p.image && (
                                    <img
                                        src={p.image}
                                        alt={p.title}
                                        style={{
                                            width: 40,
                                            height: 40,
                                            objectFit: "cover",
                                            borderRadius: 6,
                                        }}
                                    />
                                )}

                                <Text as="p" variant="bodySm">
                                    {p.title}
                                </Text>
                            </div>
                        ))}

                        <TextField
                            label="Discount percentage"
                            value={percent}
                            onChange={setPercent}
                            autoComplete="off"
                        />

                        <Button
                            variant="primary"
                            onClick={saveConfig}
                            loading={loadingSave}
                        >
                            Save
                        </Button>

                    </BlockStack>
                </Card>

            </BlockStack>
        </Page>
    );
}