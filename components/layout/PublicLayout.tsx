 

// import ChatWrapper from "../chat/ChatWrapper";
import { ContactBlock } from "./contact-block";
import { LayoutFooter } from "./footer";
import { LayoutHeader } from "./header";


export default   function PublicLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    return (
        <>

            {/* <ChatWrapper> */}
                <LayoutHeader />
                <main>{children}</main>
                <ContactBlock />

                <LayoutFooter />
                {/*    <FloatingButtons /> */}
            {/* </ChatWrapper> */}

        </>
    );
}
