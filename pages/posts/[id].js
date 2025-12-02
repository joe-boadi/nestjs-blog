import Layout from "../../components/layout";
import DateFormat from "../../components/date";
import utilStyles from "../../styles/utils.module.css";
import { getAllPostIds, getPostData } from "../../lib/posts";

import Head from "next/head";
import PropTypes from 'prop-types';

export async function getStaticPaths() {
    const paths = getAllPostIds();
    return {
        paths, 
        fallback: false,
    }
}

export async function getStaticProps({params}) {
    const postData = await getPostData(params.id);
    
    return {
        props: {
            postData,
        }
    }
}

export default function Post( { postData } ){

    return(
        <Layout>
            <Head>
                <title>{postData.title}</title>
            </Head>
            <article>
                <h1 className={utilStyles.headingX1}>{postData.title}</h1>
                <div className={utilStyles.lightText}>
                    {postData.id} 
                </div>
                <DateFormat dateString={postData.date} /> <br />
                <div dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
            </article>    
        </Layout>
    )
}

Post.propTypes = {
    postData: PropTypes.shape({
        id: PropTypes.string.isRequired,
        date: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        contentHtml: PropTypes.string.isRequired,
    }).isRequired,
};