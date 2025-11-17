/**
 * Supabase service
 * For storing leads in Supabase Postgres
 */

let supabase = null;

function initializeSupabase() {
    if (supabase) return; // Already initialized
    
    try {
        const { createClient } = require('@supabase/supabase-js');
        
        supabase = createClient(
            process.env.SUPABASE_URL,
            process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_KEY
        );
        
        console.log('Supabase initialized successfully');
    } catch (error) {
        console.error('Supabase initialization error:', error);
        throw new Error('Failed to initialize Supabase');
    }
}

async function saveLead(leadData) {
    if (!supabase) {
        initializeSupabase();
    }
    
    try {
        const { data, error } = await supabase
            .from('leads')
            .insert([
                {
                    name: leadData.name,
                    mobile: leadData.mobile,
                    page_url: leadData.pageURL,
                    source: leadData.source || 'landing-page',
                    project_name: leadData.projectName,
                    campaign_id: leadData.utm?.utm_campaign || null,
                    lead_meta: {
                        utm: leadData.utm || {},
                        user_agent: leadData.userAgent || '',
                        timestamp: leadData.timestamp
                    }
                }
            ])
            .select();
        
        if (error) throw error;
        
        return { success: true, id: data[0].id };
    } catch (error) {
        console.error('Supabase save error:', error);
        throw error;
    }
}

async function getLeads(projectName, limit = 100) {
    if (!supabase) {
        initializeSupabase();
    }
    
    try {
        const { data, error } = await supabase
            .from('leads')
            .select('*')
            .eq('project_name', projectName)
            .order('created_at', { ascending: false })
            .limit(limit);
        
        if (error) throw error;
        
        return data || [];
    } catch (error) {
        console.error('Supabase get error:', error);
        throw error;
    }
}

module.exports = {
    initializeSupabase,
    saveLead,
    getLeads
};

