import { useState } from "react";
import {
    Burger,
    Group,
    Button,
    Text,
    NavLink,
    Drawer,
    Stack,
    Divider,
    Box,
    useMantineTheme,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

const NAV_LINKS = ["Home", "Features", "About", "Services", "Contact"];

const Navbar = () => {
    const [opened, { toggle, close }] = useDisclosure(false);
    const [active, setActive] = useState("Home");
    const theme = useMantineTheme();

    const handleNavClick = (link: string) => {
        setActive(link);
        close();
    };

    return (
        <>
                <Box mx="auto" w="90%" maw={1200}>
                    {/* ── Desktop + Mobile Header ── */}
                    <Box
                        component="header"
                        style={{
                            position: "sticky",
                            top: 0,
                            zIndex: 100,
                            background: "#fff",
                            borderBottom: `1px solid ${theme.colors.gray[2]}`,
                            boxShadow: "0 2px 12px rgba(37,99,235,0.07)",
                        }}
                    >
                        <Group
                            h={64}
                            px="xl"
                            justify="space-between"
                            style={{ maxWidth: 1200, margin: "0 auto" }}
                        >
                            {/* Brand */}
                            <Text
                                fw={800}
                                fz="xl"
                                c="blue.6"
                                style={{ letterSpacing: "-0.5px", cursor: "pointer" }}
                                onClick={() => handleNavClick("Home")}
                                ml="0px"
                            >
                                YourBrand
                            </Text>

                            {/* Desktop Nav Links */}
                            <Group gap={4} visibleFrom="sm">
                                {NAV_LINKS.map((link) => (
                                    <Button
                                        key={link}
                                        variant={active === link ? "light" : "subtle"}
                                        color="blue"
                                        radius="md"
                                        size="sm"
                                        fw={500}
                                        onClick={() => handleNavClick(link)}
                                    >
                                        {link}
                                    </Button>
                                ))}
                                <Button
                                    ml="sm"
                                    radius="md"
                                    size="sm"
                                    fw={700}
                                    style={{ boxShadow: "0 2px 8px rgba(37,99,235,0.25)" }}
                                >
                                    Get Started
                                </Button>
                            </Group>

                            {/* Mobile Burger */}
                            <Burger
                                opened={opened}
                                onClick={toggle}
                                hiddenFrom="sm"
                                size="sm"
                                color={theme.colors.gray[7]}
                                aria-label="Toggle navigation"
                            />
                        </Group>
                    </Box>

                    {/* ── Mobile Drawer ── */}
                    <Drawer
                        opened={opened}
                        onClose={close}
                        title={
                            <Text fw={800} fz="lg" c="blue.6" style={{ letterSpacing: "-0.5px" }}>
                                YourBrand
                            </Text>
                        }
                        size="xs"
                        padding="md"
                        hiddenFrom="sm"
                        zIndex={200}
                        overlayProps={{ backgroundOpacity: 0.35, blur: 2 }}
                    >
                        <Stack gap={4} mt="xs">
                            {NAV_LINKS.map((link) => (
                                <NavLink
                                    key={link}
                                    label={link}
                                    active={active === link}
                                    onClick={() => handleNavClick(link)}
                                    fw={500}
                                    style={{ borderRadius: 8 }}
                                    color="blue"
                                />
                            ))}
                            <Divider my="sm" />
                            <Button fullWidth radius="md" fw={700} size="md">
                                Get Started
                            </Button>
                        </Stack>
                    </Drawer>
                </Box>

        </>
    );
}

export default Navbar;