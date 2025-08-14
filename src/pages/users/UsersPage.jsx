import { Page, PageSection, Bullseye, Brand, Title } from "@patternfly/react-core";
import TableColumnManagement from "./UsersTable";
import UsersTable from "./UsersTable";

const UsersPage = () => {

    return (
        <PageSection>
            <UsersTable/>
        </PageSection>
    );
};

export default UsersPage;
